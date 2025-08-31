import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, Image } from 'react-native';
import { JobListItem } from '@/components/JobListItem';
import { useJobs } from '@/contexts/JobContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { useFilter } from '@/contexts/FilterContext';
import { useSort } from '@/contexts/SortContext';
import { Heart, ArrowLeft } from 'lucide-react-native';
import { useRouter } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../_layout';
import { SortFilterPanel } from '@/components/SortFilterPanel';
import { useState, useMemo } from 'react';

export default function ChosenScreen() {
  const { getChosenJobs, removeApplication } = useJobs();
  const { t } = useLanguage();
  const { filters } = useFilter();
  const { sortState, applySort } = useSort();
  const router = useRouter();
  const chosenJobs = getChosenJobs();
  const { theme } = useTheme();
  const [isFilterVisible, setIsFilterVisible] = useState(false);

  // Apply filters and sort to chosen jobs
  const processedChosenJobs = useMemo(() => {
    try {
      let filteredJobs = [...chosenJobs];
      
      // Apply filters
      if (filters.jpLevel.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.jpLevel && filters.jpLevel.includes(job.jpLevel)
        );
      }
      
      if (filters.jobTypes.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.jobType && filters.jobTypes.includes(job.jobType)
        );
      }
      
      if (filters.commutePerks.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.commutePerks && job.commutePerks.some(perk => 
            filters.commutePerks.includes(perk)
          )
        );
      }
      
      if (filters.workValues.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.workValues && job.workValues.some(value => 
            filters.workValues.includes(value)
          )
        );
      }
      
      if (filters.employmentType.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.employmentType && filters.employmentType.includes(job.employmentType)
        );
      }
      
      if (filters.employmentPeriod.length > 0) {
        filteredJobs = filteredJobs.filter(job => 
          job.employmentPeriod && filters.employmentPeriod.includes(job.employmentPeriod)
        );
      }
      
      if (filters.wageMin !== undefined || filters.wageMax !== undefined) {
        filteredJobs = filteredJobs.filter(job => {
          const hourlyWage = job.hourlyWage || 0;
          const dailyWage = job.dailyWage || 0;
          const wage = Math.max(hourlyWage, dailyWage);
          
          if (filters.wageMin !== undefined && wage < filters.wageMin) return false;
          if (filters.wageMax !== undefined && wage > filters.wageMax) return false;
          return true;
        });
      }
      
      // Apply sorting
      if (sortState.key && sortState.order) {
        filteredJobs = applySort(filteredJobs);
      }
      
      return filteredJobs;
    } catch (error) {
      console.error('Error processing chosen jobs:', error);
      return chosenJobs;
    }
  }, [chosenJobs, filters, sortState, applySort]);

  return (
    <SafeAreaView style={[styles.container, theme === 'dark' && { backgroundColor: '#18181b' }]}>
      <LinearGradient
        colors={theme === 'dark' ? ['#222', '#111'] : ['#10B981', '#059669']}
        style={styles.header}
      >
        <View style={styles.headerContent}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.push('/(tabs)')}
          >
            <ArrowLeft size={24} color="#ffffff" />
          </TouchableOpacity>
          <Text style={[styles.title, theme === 'dark' && { color: '#fff' }]}>{t('tabs.chosen')}</Text>
          <TouchableOpacity
            style={styles.filterButton}
            onPress={() => setIsFilterVisible(true)}
          >
            <Image
              source={require('../../assets/images/icon/filter.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </LinearGradient>
      
      {chosenJobs.length === 0 ? (
        <View style={styles.emptyState}>
          <View style={[styles.emptyIcon, theme === 'dark' && { backgroundColor: '#27272a', borderColor: '#10B981' }]}>
            <Heart size={64} color="#10B981" />
          </View>
          <Text style={[styles.emptyText, theme === 'dark' && { color: '#fff' }]}>{t('empty.chosen')}</Text>
          <Text style={[styles.emptySubtext, theme === 'dark' && { color: '#a1a1aa' }]}>{t('empty.chosenSub')}</Text>
        </View>
      ) : (
        <FlatList
          data={processedChosenJobs}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View>
              <JobListItem job={item} />
              <TouchableOpacity
                style={styles.undo}
                onPress={() => removeApplication(item.id)}
              >
                <Text style={styles.undoText}>{t('jobs.undo')}</Text>
              </TouchableOpacity>
            </View>
          )}
          contentContainerStyle={styles.list}
          showsVerticalScrollIndicator={false}
        />
      )}
      
      {isFilterVisible && (
        <SortFilterPanel
          visible={isFilterVisible}
          onClose={() => setIsFilterVisible(false)}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f0fdf4',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 60,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: {
    fontSize: 28,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
  },
  filterButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  list: {
    padding: 20,
  },
  emptyState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 40,
  },
  emptyIcon: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#f0fdf4',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 24,
    borderWidth: 3,
    borderColor: '#10B981',
  },
  emptyText: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#1f2937',
    marginBottom: 8,
    textAlign: 'center',
  },
  emptySubtext: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#6b7280',
    textAlign: 'center',
  },
  undo: {
    alignSelf: 'flex-end',
    marginRight: 20,
    marginTop: 8,
    backgroundColor: '#e5f7ef',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  undoText: {
    color: '#059669',
    fontFamily: 'Inter-Bold',
  },
});