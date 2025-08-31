import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, Image, Dimensions } from 'react-native';
import { SwipeCards } from '@/components/SwipeCards';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import { useLanguage } from '@/contexts/LanguageContext';
import { CustomFooter } from '@/components/CustomFooter';
import { HamburgerMenu } from '@/components/HamburgerMenu';
import { SortFilterPanel } from '@/components/SortFilterPanel';
import { useTheme } from '../_layout';
import { useState } from 'react';

const { width, height } = Dimensions.get('window');

export default function HomeScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const { theme } = useTheme();
  const [isFilterVisible, setIsFilterVisible] = useState(false);
  


  return (
    <>
      <SafeAreaView style={[styles.container, theme === 'dark' && { backgroundColor: '#18181b' }]}>
        <LinearGradient
          colors={['#ffffff', '#ffffff']}
          style={styles.header}
        >
          <View style={styles.headerContent}>
            <HamburgerMenu />
            
            <View style={styles.titleContainer}>
              <Text style={[styles.title, theme === 'dark' && { color: '#fff' }]}>{t('home.jobList')}</Text>
            </View>
            
            <TouchableOpacity
              style={styles.headerButton}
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
        
        <View style={styles.content}>
          <SwipeCards />
        </View>
        
        <CustomFooter />
      </SafeAreaView>
      
      {isFilterVisible && (
        <SortFilterPanel
          visible={isFilterVisible}
          onClose={() => setIsFilterVisible(false)}
        />
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#faf0e6',
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 44,
    paddingBottom: 20,
  },
  headerContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  headerButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#c5a06d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleContainer: {
    alignItems: 'center',
    flex: 1,
  },
  title: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: '#111827',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#6b7280',
    textAlign: 'center',
  },
  content: {
    flex: 1,
    paddingHorizontal: 20,
    paddingTop: 0,
    marginTop: -10,
  },
});