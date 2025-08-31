import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Modal,
  SafeAreaView,
  ScrollView,
  Dimensions,
  StatusBar,
  Image,
} from 'react-native';
import { X, ChevronUp, ChevronDown } from 'lucide-react-native';
import { useSort } from '@/contexts/SortContext';
import { useFilter } from '@/contexts/FilterContext';
import { useLanguage } from '@/contexts/LanguageContext';
import { NewFilterModal } from './NewFilterModal';

interface SortFilterPanelProps {
  visible: boolean;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');
const statusBarHeight = StatusBar.currentHeight || 44; // iOS default
const isSmallScreen = height < 700;
const isMediumScreen = height >= 700 && height < 900;

export const SortFilterPanel: React.FC<SortFilterPanelProps> = ({
  visible,
  onClose,
}) => {
  const { sortState, setSortKey, setSortOrder, toggleSortOrder } = useSort();
  const { filters, hasActiveFilters } = useFilter();
  const { t } = useLanguage();
  
  const [activeModal, setActiveModal] = useState<string | null>(null);
  const [selectedFilters, setSelectedFilters] = useState<string[]>([]);
  const [activeSortModal, setActiveSortModal] = useState<string | null>(null);
  
  // Local state for individual sort directions
  const [sortDirections, setSortDirections] = useState<{[key: string]: 'asc' | 'desc' | null}>({
    hourlyWage: null,
    homeCommute: null,
    schoolCommute: null,
  });
  
  // Local state for individual radio button selections
  const [selectedSortOptions, setSelectedSortOptions] = useState<string[]>([]);



  const sortOptions = [
    {
      key: 'hourlyWage',
      label: t('filter.wage'),
      icon: require('@/assets/images/icon/yen.png'),
      isImage: true,
    },
    {
      key: 'homeCommute',
      label: t('filter.homeCommute'),
      icon: '🏠',
    },
    {
      key: 'schoolCommute',
      label: t('filter.schoolCommute'),
      icon: '🏫',
    },
  ];

  const filterOptions = [
    {
      key: 'jobType',
      label: t('filter.jobType'),
      icon: require('@/assets/images/icon/task.png'),
      isImage: true,
      hasValue: filters.jobTypes.length > 0,
    },
    {
      key: 'jpLevel',
      label: t('filter.japaneseLevel'),
      icon: '🇯🇵',
      hasValue: filters.jpLevel && filters.jpLevel.length > 0,
    },
    {
      key: 'commutePerks',
      label: t('filter.commutePerks'),
      icon: require('@/assets/images/icon/footstep.png'),
      isImage: true,
      hasValue: filters.commutePerks && filters.commutePerks.length > 0,
    },
    {
      key: 'workValues',
      label: t('filter.workValues'),
      icon: '⭐',
      hasValue: filters.workValues && filters.workValues.length > 0,
    },
    {
      key: 'employmentType',
      label: t('filter.employmentType'),
      icon: require('@/assets/images/icon/computer-worker.png'),
      isImage: true,
      hasValue: filters.employmentType && filters.employmentType.length > 0,
    },
    {
      key: 'employmentPeriod',
      label: t('filter.employmentPeriod'),
      icon: require('@/assets/images/icon/schedule.png'),
      isImage: true,
      hasValue: filters.employmentPeriod && filters.employmentPeriod.length > 0,
    },
    {
      key: 'wage',
      label: t('filter.wage'),
      icon: require('@/assets/images/icon/yen.png'),
      isImage: true,
      hasValue: filters.wageMin !== undefined || filters.wageMax !== undefined,
    },
  ];

  const handleSortPress = (key: string) => {
    if (sortState.key === key) {
      toggleSortOrder();
    } else {
      setSortKey(key as any);
    }
  };

  const renderSortOption = (option: any) => {
    const isActive = sortState.key === option.key;
    const isAscending = sortState.order === 'asc';
    
    // Get local direction state for this option
    const localDirection = sortDirections[option.key];
    const hasLocalDirection = localDirection !== null;
    
    // Get local radio button state for this option
    const isLocallySelected = selectedSortOptions.includes(option.key);

    const handleRadioPress = () => {
      // Toggle local radio button selection
      if (isLocallySelected) {
        setSelectedSortOptions(prev => prev.filter(key => key !== option.key));
      } else {
        setSelectedSortOptions(prev => [...prev, option.key]);
      }
      
      // Also handle global sort press
      handleSortPress(option.key);
    };

    const handleTextPress = () => {
      if (option.key === 'hourlyWage') {
        setActiveSortModal('sortWage');
      } else if (option.key === 'homeCommute') {
        setActiveSortModal('homeCommute');
      } else if (option.key === 'schoolCommute') {
        setActiveSortModal('schoolCommute');
      } else {
        if (isActive) {
          toggleSortOrder();
        } else {
          handleSortPress(option.key);
        }
      }
    };

    const handleDirectionPress = (key: string, order: 'asc' | 'desc') => {
      console.log(`Direction pressed: ${key} - ${order}`);
      
      // Update local direction state
      setSortDirections(prev => ({
        ...prev,
        [key]: order
      }));
      
      // Auto-select radio button when direction is pressed
      if (!selectedSortOptions.includes(key)) {
        setSelectedSortOptions(prev => [...prev, key]);
      }
      
      // Also update global sort state
      setSortKey(key as any);
      setSortOrder(order);
    };

    return (
      <View key={option.key} style={styles.sortRow}>
        <TouchableOpacity 
          style={styles.radioButtonContainer}
          onPress={handleRadioPress}
        >
          <View style={[
            styles.radioButton,
            isLocallySelected && styles.radioButtonActive
          ]}>
            {isLocallySelected && <View style={styles.radioButtonInner} />}
          </View>
        </TouchableOpacity>
        
        <View style={styles.iconContainer}>
          {option.isImage ? (
            <Image source={option.icon} style={styles.iconImage} />
          ) : (
            <Text style={styles.icon}>{option.icon}</Text>
          )}
        </View>
        
        <TouchableOpacity 
          style={styles.textContainer}
          onPress={handleTextPress}
        >
          <Text style={styles.text}>{option.label}</Text>
        </TouchableOpacity>
        
        <View style={styles.directionButtons}>
          <TouchableOpacity 
            style={[
              styles.directionButton,
              (hasLocalDirection && localDirection === 'asc') && styles.directionButtonActive
            ]}
            onPress={() => handleDirectionPress(option.key, 'asc')}
          >
            <Text style={[
              styles.directionIcon,
              (hasLocalDirection && localDirection === 'asc') && styles.directionIconActive
            ]}>△</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[
              styles.directionButton,
              (hasLocalDirection && localDirection === 'desc') && styles.directionButtonActive
            ]}
            onPress={() => handleDirectionPress(option.key, 'desc')}
          >
            <Text style={[
              styles.directionIcon,
              (hasLocalDirection && localDirection === 'desc') && styles.directionIconActive
            ]}>▽</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  };

  const renderFilterOption = (option: any) => {
    const isSelected = selectedFilters.includes(option.key);
    
    const handleRadioPress = () => {
      if (isSelected) {
        setSelectedFilters(selectedFilters.filter(key => key !== option.key));
      } else {
        setSelectedFilters([...selectedFilters, option.key]);
      }
    };

    const handleTextPress = () => {
      setActiveModal(option.key);
    };

    return (
      <View key={option.key} style={styles.filterRow}>
        <TouchableOpacity 
          style={styles.filterRadioButtonContainer}
          onPress={handleRadioPress}
        >
          <View style={[
            styles.filterRadioButton,
            (isSelected || option.hasValue) && styles.filterRadioButtonActive
          ]}>
            {(isSelected || option.hasValue) && <View style={styles.filterRadioButtonInner} />}
          </View>
        </TouchableOpacity>
        
        <View style={styles.filterIconContainer}>
          {option.isImage ? (
            <Image source={option.icon} style={styles.iconImage} />
          ) : (
            <Text style={styles.filterIcon}>{option.icon}</Text>
          )}
        </View>
        
        <TouchableOpacity 
          style={styles.filterTextContainer}
          onPress={handleTextPress}
        >
          <Text style={styles.filterLabel}>{option.label}</Text>
        </TouchableOpacity>
      </View>
    );
  };

  return (
    <View style={styles.modalOverlay}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlayBackground} />
      </TouchableWithoutFeedback>
      
      <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{t('filter.sort')}</Text>
            <TouchableOpacity onPress={onClose}>
              <X size={24} color="#007AFF" />
            </TouchableOpacity>
          </View>

          {/* Content */}
          <ScrollView style={styles.modalContent} showsVerticalScrollIndicator={false}>
            {/* Sort Section */}
            <View style={styles.modalSection}>
              {sortOptions.map(renderSortOption)}
            </View>

            {/* Divider */}
            <View style={styles.modalDivider} />

            {/* Filter Header */}
            <View style={styles.modalSection}>
              <Text style={styles.sectionTitle}>{t('filter.filter')}</Text>
            </View>

            {/* Filter Section */}
            <View style={styles.modalSection}>
              {filterOptions.map(renderFilterOption)}
            </View>
          </ScrollView>
      </View>
      
      {/* Filter Modals */}
      {activeModal && (
        <NewFilterModal
          visible={activeModal !== null}
          filterType={activeModal}
          title={filterOptions.find(opt => opt.key === activeModal)?.label || ''}
          onClose={() => setActiveModal(null)}
        />
      )}

      {/* Sort Wage Modal */}
      {activeSortModal && (
        <NewFilterModal
          visible={activeSortModal !== null}
          filterType={activeSortModal}
          title={t('filter.wage')}
          onClose={() => setActiveSortModal(null)}
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
    zIndex: 1000,
  },
  overlayBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: Math.min(280, width * 0.7),
    height: Math.min(500, height * 0.7),
    marginTop: statusBarHeight + 10,
    marginRight: 15,
    zIndex: 1001,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  modalTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    minHeight: 200,
  },
  modalSection: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  modalDivider: {
    height: 1,
    backgroundColor: '#F2F2F7',
    marginHorizontal: 16,
    marginVertical: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 10,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },

  directionButtons: {
    flexDirection: 'column',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  radioButtonContainer: {
    marginRight: 10,
  },
  radioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radioButtonActive: {
    borderColor: '#007AFF',
  },
  radioButtonInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
  },
  directionButton: {
    padding: 2,
    minWidth: 16,
    alignItems: 'center',
    marginVertical: 1,
  },
  directionButtonActive: {
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  directionIcon: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  directionIconActive: {
    color: '#FFFFFF',
  },
  iconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  icon: {
    fontSize: 12,
  },
  iconImage: {
    width: 12,
    height: 12,
    resizeMode: 'contain',
  },
  textContainer: {
    flex: 1,
    marginRight: 8,
  },
  text: {
    fontSize: 14,
    color: '#000000',
  },
  filterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  filterRadioButtonContainer: {
    marginRight: 10,
  },
  filterRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
  },
  filterRadioButtonActive: {
    borderColor: '#007AFF',
  },
  filterRadioButtonInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
  },
  filterIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  filterIcon: {
    fontSize: 12,
  },
  filterTextContainer: {
    flex: 1,
    marginRight: 8,
  },
  filterLabel: {
    fontSize: 14,
    color: '#000000',
  },
});
