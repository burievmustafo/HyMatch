import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  ScrollView,
  SafeAreaView,
  Dimensions,
  StatusBar,
  TouchableWithoutFeedback,
  TextInput,
} from 'react-native';
import { X, Check } from 'lucide-react-native';
import { useFilterContext } from '@/contexts/FilterContext';
import { useLanguage } from '@/contexts/LanguageContext';
import Slider from '@react-native-community/slider';

interface NewFilterModalProps {
  visible: boolean;
  filterType: string | null;
  title?: string;
  onClose: () => void;
}

const { width, height } = Dimensions.get('window');
const statusBarHeight = StatusBar.currentHeight || 44;
const isSmallScreen = height < 700;

export const NewFilterModal: React.FC<NewFilterModalProps> = ({
  visible,
  filterType,
  title,
  onClose,
}) => {
  const { filters, updateFilter } = useFilterContext();
  const { t } = useLanguage();
  
  const [tempWageMin, setTempWageMin] = useState(filters.wageMin || 800);
  const [tempWageMax, setTempWageMax] = useState(filters.wageMax || 2000);



  const jobTypeOptions = [
    { key: 'cooking', label: t('filter.jobTypes.cooking') },
    { key: 'delivery', label: t('filter.jobTypes.delivery') },
    { key: 'warehouse', label: t('filter.jobTypes.warehouse') },
    { key: 'cleaning', label: t('filter.jobTypes.cleaning') },
    { key: 'retail', label: t('filter.jobTypes.retail') },
    { key: 'restaurant', label: t('filter.jobTypes.restaurant') },
    { key: 'office', label: t('filter.jobTypes.office') },
    { key: 'construction', label: t('filter.jobTypes.construction') },
  ];

  const jpLevelOptions = [
    { key: 'N5', label: t('filter.jpLevel.N5') },
    { key: 'N4', label: t('filter.jpLevel.N4') },
    { key: 'N3', label: t('filter.jpLevel.N3') },
    { key: 'N2', label: t('filter.jpLevel.N2') },
    { key: 'N1', label: t('filter.jpLevel.N1') },
  ];

  const commutePerksOptions = [
    { key: 'nearStation', label: t('filter.commutePerks.nearStation') },
    { key: 'bikeParking', label: t('filter.commutePerks.bikeParking') },
    { key: 'busStop', label: t('filter.commutePerks.busStop') },
    { key: 'nightShift', label: t('filter.commutePerks.nightShift') },
    { key: 'flexible', label: t('filter.commutePerks.flexible') },
  ];

  const workValuesOptions = [
    { key: 'flexTime', label: t('filter.workValues.flexTime') },
    { key: 'friendlyTeam', label: t('filter.workValues.friendlyTeam') },
    { key: 'shortShifts', label: t('filter.workValues.shortShifts') },
    { key: 'goodPay', label: t('filter.workValues.goodPay') },
    { key: 'training', label: t('filter.workValues.training') },
  ];

  const employmentTypeOptions = [
    { key: 'partTime', label: t('filter.employmentType.partTime') },
    { key: 'contract', label: t('filter.employmentType.contract') },
    { key: 'fullTime', label: t('filter.employmentType.fullTime') },
    { key: 'temporary', label: t('filter.employmentType.temporary') },
    { key: 'freelance', label: t('filter.employmentType.freelance') },
  ];

  const employmentPeriodOptions = [
    { key: 'shortTerm', label: t('filter.employmentPeriod.shortTerm') },
    { key: 'mediumTerm', label: t('filter.employmentPeriod.mediumTerm') },
    { key: 'longTerm', label: t('filter.employmentPeriod.longTerm') },
    { key: 'permanent', label: t('filter.employmentPeriod.permanent') },
    { key: 'seasonal', label: t('filter.employmentPeriod.seasonal') },
  ];

  const getModalTitle = () => {
    switch (filterType) {
      case 'jobTypes': return t('filter.jobType');
      case 'jpLevel': return t('filter.japaneseLevel');
      case 'wage': return t('filter.wage');
      case 'commutePerks': return t('filter.commutePerks');
      case 'workValues': return t('filter.workValues');
      case 'employmentType': return t('filter.employmentType');
      case 'employmentPeriod': return t('filter.employmentPeriod');
      default: return t('filter.filter');
    }
  };

  const getOptions = () => {
    switch (filterType) {
      case 'jobTypes': return jobTypeOptions;
      case 'jpLevel': return jpLevelOptions;
      case 'commutePerks': return commutePerksOptions;
      case 'workValues': return workValuesOptions;
      case 'employmentType': return employmentTypeOptions;
      case 'employmentPeriod': return employmentPeriodOptions;
      default: return [];
    }
  };

  const isSelected = (key: string) => {
    switch (filterType) {
      case 'jobTypes': return filters.jobTypes.includes(key);
      case 'jpLevel': return filters.jpLevel.includes(key);
      case 'commutePerks': return filters.commutePerks.includes(key);
      case 'workValues': return filters.workValues.includes(key);
      case 'employmentType': return filters.employmentType.includes(key);
      case 'employmentPeriod': return filters.employmentPeriod.includes(key);
      default: return false;
    }
  };

  const toggleSelection = (key: string) => {
    switch (filterType) {
      case 'jobTypes':
        const newJobTypes = filters.jobTypes.includes(key)
          ? filters.jobTypes.filter(item => item !== key)
          : [...filters.jobTypes, key];
        updateFilter('jobTypes', newJobTypes);
        break;
      case 'jpLevel':
        const newJpLevel = filters.jpLevel.includes(key)
          ? filters.jpLevel.filter(item => item !== key)
          : [...filters.jpLevel, key];
        updateFilter('jpLevel', newJpLevel);
        break;
      case 'commutePerks':
        const newCommutePerks = filters.commutePerks.includes(key)
          ? filters.commutePerks.filter(item => item !== key)
          : [...filters.commutePerks, key];
        updateFilter('commutePerks', newCommutePerks);
        break;
      case 'workValues':
        const newWorkValues = filters.workValues.includes(key)
          ? filters.workValues.filter(item => item !== key)
          : [...filters.workValues, key];
        updateFilter('workValues', newWorkValues);
        break;
      case 'employmentType':
        const newEmploymentType = filters.employmentType.includes(key)
          ? filters.employmentType.filter(item => item !== key)
          : [...filters.employmentType, key];
        updateFilter('employmentType', newEmploymentType);
        break;
      case 'employmentPeriod':
        const newEmploymentPeriod = filters.employmentPeriod.includes(key)
          ? filters.employmentPeriod.filter(item => item !== key)
          : [...filters.employmentPeriod, key];
        updateFilter('employmentPeriod', newEmploymentPeriod);
        break;
    }
  };

  const handleWageChange = () => {
    updateFilter('wageMin', tempWageMin);
    updateFilter('wageMax', tempWageMax);
    onClose();
  };

  const handleSave = () => {
    console.log('Save pressed for filterType:', filterType);
    
    switch (filterType) {
      case 'jpLevel':
        if (selectedJapaneseLevel) {
          console.log('Saving Japanese level:', selectedJapaneseLevel);
          updateFilter('jpLevel', [selectedJapaneseLevel]);
        } else {
          updateFilter('jpLevel', []);
        }
        break;
        
      case 'commutePerks':
        console.log('Saving commute perks:', selectedCommutePerks);
        updateFilter('commutePerks', selectedCommutePerks);
        break;
        
      case 'workValues':
        console.log('Saving work values:', selectedWorkValues);
        updateFilter('workValues', selectedWorkValues);
        break;
        
      case 'employmentType':
        if (selectedEmploymentType) {
          console.log('Saving employment type:', selectedEmploymentType);
          updateFilter('employmentType', [selectedEmploymentType]);
        } else {
          updateFilter('employmentType', []);
        }
        break;
        
      case 'employmentPeriod':
        if (selectedEmploymentPeriod) {
          console.log('Saving employment period:', selectedEmploymentPeriod);
          updateFilter('employmentPeriod', [selectedEmploymentPeriod]);
        } else {
          updateFilter('employmentPeriod', []);
        }
        break;
        
      case 'jobType':
        if (selectedJobType) {
          console.log('Saving job type:', selectedJobType);
          updateFilter('jobTypes', [selectedJobType]);
        } else {
          updateFilter('jobTypes', []);
        }
        break;
        
      case 'wage':
        console.log('Saving wage:', { wageMin: tempWageMin, wageMax: tempWageMax });
        updateFilter('wageMin', tempWageMin);
        updateFilter('wageMax', tempWageMax);
        break;
        
      default:
        console.log('No save handler for filterType:', filterType);
        break;
    }
    
    onClose();
  };

  const [selectedWageOption, setSelectedWageOption] = useState('salary');
  const [wageValues, setWageValues] = useState<{[key: string]: string}>({
    salary: '',
    hourly: '',
    daily: '',
    weekly: '',
    monthly: '',
  });
  const [showDropdown, setShowDropdown] = useState<string | null>(null);
  const [selectedJobType, setSelectedJobType] = useState<string | null>(
    filters.jobTypes.length > 0 ? filters.jobTypes[0] : null
  );
  const [selectedJapaneseLevel, setSelectedJapaneseLevel] = useState<string | null>(
    filters.jpLevel.length > 0 ? filters.jpLevel[0] : null
  );
  const [selectedCommutePerks, setSelectedCommutePerks] = useState<string[]>(filters.commutePerks || []);
  const [selectedWorkValues, setSelectedWorkValues] = useState<string[]>(filters.workValues || []);
  const [selectedEmploymentType, setSelectedEmploymentType] = useState<string | null>(
    filters.employmentType.length > 0 ? filters.employmentType[0] : null
  );
  const [selectedEmploymentPeriod, setSelectedEmploymentPeriod] = useState<string | null>(
    filters.employmentPeriod.length > 0 ? filters.employmentPeriod[0] : null
  );
  const [selectedSortWage, setSelectedSortWage] = useState<string | null>(null);
  const [sortWageDirections, setSortWageDirections] = useState<{[key: string]: 'asc' | 'desc'}>({
    hourly: 'desc',
    daily: 'desc',
    weekly: 'desc',
    monthly: 'desc',
  });
  const [selectedHomeCommute, setSelectedHomeCommute] = useState<string | null>(null);
  const [selectedSchoolCommute, setSelectedSchoolCommute] = useState<string | null>(null);

  // Sync state when modal opens or filterType changes
  useEffect(() => {
    if (visible) {
      console.log('Modal opened for filterType:', filterType, 'Current filters:', filters);
      
      // Reset and sync state based on current filters
      switch (filterType) {
        case 'jpLevel':
          const currentJpLevel = filters.jpLevel.length > 0 ? filters.jpLevel[0] : null;
          setSelectedJapaneseLevel(currentJpLevel);
          console.log('Synced jpLevel state:', currentJpLevel);
          break;
        case 'jobType':
          const currentJobType = filters.jobTypes.length > 0 ? filters.jobTypes[0] : null;
          setSelectedJobType(currentJobType);
          console.log('Synced jobType state:', currentJobType);
          break;
        case 'commutePerks':
          setSelectedCommutePerks([...filters.commutePerks]);
          console.log('Synced commutePerks state:', filters.commutePerks);
          break;
        case 'workValues':
          setSelectedWorkValues([...filters.workValues]);
          console.log('Synced workValues state:', filters.workValues);
          break;
        case 'employmentType':
          const currentEmploymentType = filters.employmentType.length > 0 ? filters.employmentType[0] : null;
          setSelectedEmploymentType(currentEmploymentType);
          console.log('Synced employmentType state:', currentEmploymentType);
          break;
        case 'employmentPeriod':
          const currentEmploymentPeriod = filters.employmentPeriod.length > 0 ? filters.employmentPeriod[0] : null;
          setSelectedEmploymentPeriod(currentEmploymentPeriod);
          console.log('Synced employmentPeriod state:', currentEmploymentPeriod);
          break;
      }
    }
  }, [visible, filterType, filters]);

  const renderContent = () => {
    const getJobTypeOptions = () => {
      return [
        { key: 'cooking', label: t('filter.jobTypes.cooking'), icon: '🍴' },
        { key: 'customer_service', label: t('filter.jobTypes.customerService'), icon: '👥' },
        { key: 'sales', label: t('filter.jobTypes.sales'), icon: '🛍️' },
        { key: 'cleaning', label: t('filter.jobTypes.cleaning'), icon: '🧹' },
        { key: 'factory', label: t('filter.jobTypes.factory'), icon: '🏭' },
        { key: 'warehouse', label: t('filter.jobTypes.warehouse'), icon: '🏢' },
        { key: 'light_work', label: t('filter.jobTypes.lightWork'), icon: '📦' },
        { key: 'delivery', label: t('filter.jobTypes.delivery'), icon: '🛵' },
        { key: 'construction', label: t('filter.jobTypes.construction'), icon: '🔨' },
        { key: 'medical', label: t('filter.jobTypes.medical'), icon: '🏥' },
        { key: 'education', label: t('filter.jobTypes.education'), icon: '📚' },
        { key: 'interpreter', label: t('filter.jobTypes.interpreter'), icon: '🌐' },
        { key: 'office', label: t('filter.jobTypes.office'), icon: '👔' },
        { key: 'creative', label: t('filter.jobTypes.creative'), icon: '🎨' },
        { key: 'hotel', label: t('filter.jobTypes.hotel'), icon: '🏨' },
        { key: 'driver', label: t('filter.jobTypes.driver'), icon: '🚗' },
      ];
    };

    if (filterType === 'wage') {
      const wageOptions = [
        { key: 'salary', label: t('filter.wage'), icon: '💰' },
        { key: 'hourly', label: t('filter.wageType.hourly'), icon: '⏰' },
        { key: 'daily', label: t('filter.wageType.daily'), icon: '📅' },
        { key: 'weekly', label: t('filter.wageType.weekly'), icon: '📆' },
        { key: 'monthly', label: t('filter.wageType.monthly'), icon: '🗓️' },
      ];

      const handleRadioPress = (key: string) => {
        setSelectedWageOption(key);
      };

      const handleInputPress = (key: string) => {
        setShowDropdown(showDropdown === key ? null : key);
      };

      const handleDropdownSelect = (key: string, value: string) => {
        setWageValues(prev => ({
          ...prev,
          [key]: value
        }));
        setShowDropdown(null);
      };

      const getDropdownOptions = (key: string) => {
        const options = {
          salary: ['100,000', '200,000', '300,000', '400,000', '500,000', '600,000', '700,000', '800,000', '900,000', '1,000,000'],
          hourly: ['800', '900', '1,000', '1,100', '1,200', '1,300', '1,400', '1,500', '1,600', '1,700', '1,800', '1,900', '2,000'],
          daily: ['8,000', '9,000', '10,000', '11,000', '12,000', '13,000', '14,000', '15,000', '16,000', '17,000', '18,000', '19,000', '20,000'],
          weekly: ['40,000', '50,000', '60,000', '70,000', '80,000', '90,000', '100,000', '110,000', '120,000', '130,000', '140,000', '150,000'],
          monthly: ['200,000', '250,000', '300,000', '350,000', '400,000', '450,000', '500,000', '550,000', '600,000', '650,000', '700,000', '750,000', '800,000'],
        };
        return options[key as keyof typeof options] || [];
      };

      return (
        <View style={styles.wageContainer}>
          {wageOptions.map((option: any) => (
            <View key={option.key} style={styles.wageOptionRow}>
              <TouchableOpacity onPress={() => handleRadioPress(option.key)}>
                <View style={[styles.wageRadioButton, selectedWageOption === option.key && styles.wageActiveRadio]}>
                  {selectedWageOption === option.key && <View style={styles.wageRadioInner} />}
                </View>
              </TouchableOpacity>
              
              <View style={styles.wageTextArea}>
                <View style={styles.wageIconContainer}>
                  <Text style={styles.wageIcon}>{option.icon}</Text>
                </View>
                <Text style={styles.wageOptionLabel}>{option.label}</Text>
              </View>
              
              <View style={styles.wageInputContainer}>
                <TouchableOpacity 
                  style={styles.wageInput}
                  onPress={() => handleInputPress(option.key)}
                >
                  <Text style={[styles.wageInputText, !wageValues[option.key] && styles.wageInputPlaceholder]}>
                    {wageValues[option.key] || ''}
                  </Text>
                  <Text style={styles.wageDropdownArrow}>▼</Text>
                </TouchableOpacity>
                <Text style={styles.wageUnit}>~円</Text>
                
                {showDropdown === option.key && (
                  <View style={styles.wageDropdown}>
                    <ScrollView 
                      showsVerticalScrollIndicator={false}
                      nestedScrollEnabled={true}
                    >
                      {getDropdownOptions(option.key).map((value, index) => (
                        <TouchableOpacity
                          key={index}
                          style={styles.wageDropdownItem}
                          onPress={() => handleDropdownSelect(option.key, value)}
                        >
                          <Text style={styles.wageDropdownText}>{value}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}
              </View>
            </View>
          ))}
        </View>
      );
    } else if (filterType === 'jpLevel') {
      const japaneseLevelOptions = [
        { key: 'N5', label: t('filter.jpLevel.N5') },
        { key: 'N4', label: t('filter.jpLevel.N4') },
        { key: 'N3', label: t('filter.jpLevel.N3') },
        { key: 'N2', label: t('filter.jpLevel.N2') },
        { key: 'N1', label: t('filter.jpLevel.N1') },
      ];

      const handleJapaneseLevelSelect = (key: string) => {
        setSelectedJapaneseLevel(selectedJapaneseLevel === key ? null : key);
      };

      return (
        <View style={styles.japaneseLevelContainer}>
          {japaneseLevelOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.japaneseLevelRow,
                selectedJapaneseLevel === option.key && styles.japaneseLevelRowSelected
              ]}
              onPress={() => handleJapaneseLevelSelect(option.key)}
            >
              <View style={[
                styles.japaneseLevelRadioButton,
                selectedJapaneseLevel === option.key && styles.japaneseLevelActiveRadio
              ]}>
                {selectedJapaneseLevel === option.key && <View style={styles.japaneseLevelRadioInner} />}
              </View>
              
              <Text style={styles.japaneseLevelLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'commutePerks') {
      const commutePerksOptions = [
        { key: 'shuttle_bus', label: t('filter.commutePerks.shuttleBus'), icon: '🚌' },
        { key: 'bicycle_parking', label: t('filter.commutePerks.bicycleParking'), icon: '🚲' },
        { key: 'near_bus_stop', label: t('filter.commutePerks.nearBusStop'), icon: '🚏' },
      ];

      const handleCommutePerkSelect = (key: string) => {
        setSelectedCommutePerks(prev => {
          if (prev.includes(key)) {
            return prev.filter(item => item !== key);
          } else {
            return [...prev, key];
          }
        });
      };

      return (
        <View style={styles.commutePerksContainer}>
          {commutePerksOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.commutePerksRow,
                selectedCommutePerks.includes(option.key) && styles.commutePerksRowSelected
              ]}
              onPress={() => handleCommutePerkSelect(option.key)}
            >
              <View style={[
                styles.commutePerksRadioButton,
                selectedCommutePerks.includes(option.key) && styles.commutePerksActiveRadio
              ]}>
                {selectedCommutePerks.includes(option.key) && <View style={styles.commutePerksRadioInner} />}
              </View>
              
              <View style={styles.commutePerksIconContainer}>
                <Text style={styles.commutePerksIcon}>{option.icon}</Text>
              </View>
              
              <Text style={styles.commutePerksLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'workValues') {
      const workValuesOptions = [
        { key: 'vietnamese_working', label: t('filter.workValues.vietnameseWorking'), icon: '👤' },
        { key: 'nepalese_working', label: t('filter.workValues.nepaleseWorking'), icon: '👤' },
        { key: 'chinese_working', label: t('filter.workValues.chineseWorking'), icon: '👤' },
        { key: 'korean_working', label: t('filter.workValues.koreanWorking'), icon: '👤' },
        { key: 'shift_adjustment', label: t('filter.workValues.shiftAdjustment'), icon: '⏰' },
        { key: 'no_resume', label: t('filter.workValues.noResume'), icon: '❌' },
        { key: 'no_experience', label: t('filter.noExperience'), icon: '✅' },
        { key: 'no_japanese', label: t('filter.noJapanese'), icon: '❓' },
        { key: 'salary_increase', label: t('filter.salaryIncrease'), icon: '📈' },
        { key: 'fulltime_promotion', label: t('filter.workValues.fulltimePromotion'), icon: '👔' },
        { key: 'transport_expenses', label: t('filter.workValues.transportExpenses'), icon: '🚆' },
        { key: 'meals_provided', label: t('filter.mealsProvided'), icon: '🍜' },
        { key: 'salary_negotiable', label: t('filter.salaryNegotiable'), icon: '💬' },
        { key: 'daily_payment', label: t('filter.dailyPayment'), icon: '💰' },
        { key: 'weekly_payment', label: t('filter.weeklyPayment'), icon: '💰' },
        { key: 'monthly_payment', label: t('filter.monthlyPayment'), icon: '💰' },
        { key: 'electronic_payment', label: t('filter.electronicPayment'), icon: '📱' },
        { key: 'cash_payment', label: t('filter.cashPayment'), icon: '💵' },
      ];

      const handleWorkValueSelect = (key: string) => {
        setSelectedWorkValues(prev => {
          if (prev.includes(key)) {
            return prev.filter(item => item !== key);
          } else {
            return [...prev, key];
          }
        });
      };

      return (
        <View style={styles.workValuesContainer}>
          {workValuesOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.workValuesRow,
                selectedWorkValues.includes(option.key) && styles.workValuesRowSelected
              ]}
              onPress={() => handleWorkValueSelect(option.key)}
            >
              <View style={[
                styles.workValuesRadioButton,
                selectedWorkValues.includes(option.key) && styles.workValuesActiveRadio
              ]}>
                {selectedWorkValues.includes(option.key) && <View style={styles.workValuesRadioInner} />}
              </View>
              
              <View style={styles.workValuesIconContainer}>
                <Text style={styles.workValuesIcon}>{option.icon}</Text>
              </View>
              
              <Text style={styles.workValuesLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'employmentType') {
      const employmentTypeOptions = [
        { key: 'fulltime', label: t('filter.employmentType.fulltime') },
        { key: 'contract', label: t('filter.employmentType.contract') },
        { key: 'outsourcing', label: t('filter.employmentType.outsourcing') },
        { key: 'parttime', label: t('filter.employmentType.parttime') },
      ];

      const handleEmploymentTypeSelect = (key: string) => {
        setSelectedEmploymentType(selectedEmploymentType === key ? null : key);
      };

      return (
        <View style={styles.employmentTypeContainer}>
          {employmentTypeOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.employmentTypeRow,
                selectedEmploymentType === option.key && styles.employmentTypeRowSelected
              ]}
              onPress={() => handleEmploymentTypeSelect(option.key)}
            >
              <View style={[
                styles.employmentTypeRadioButton,
                selectedEmploymentType === option.key && styles.employmentTypeActiveRadio
              ]}>
                {selectedEmploymentType === option.key && <View style={styles.employmentTypeRadioInner} />}
              </View>
              
              <Text style={styles.employmentTypeLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'employmentPeriod') {
      const employmentPeriodOptions = [
        { key: 'long_term', label: t('filter.employmentPeriod.longTerm'), badge: 'LONG\nTERM' },
        { key: 'short_term', label: t('filter.employmentPeriod.shortTerm'), badge: 'SHORT\nTERM' },
      ];

      const handleEmploymentPeriodSelect = (key: string) => {
        setSelectedEmploymentPeriod(selectedEmploymentPeriod === key ? null : key);
      };

      return (
        <View style={styles.employmentPeriodContainer}>
          {employmentPeriodOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.employmentPeriodRow,
                selectedEmploymentPeriod === option.key && styles.employmentPeriodRowSelected
              ]}
              onPress={() => handleEmploymentPeriodSelect(option.key)}
            >
              <View style={[
                styles.employmentPeriodRadioButton,
                selectedEmploymentPeriod === option.key && styles.employmentPeriodActiveRadio
              ]}>
                {selectedEmploymentPeriod === option.key && <View style={styles.employmentPeriodRadioInner} />}
              </View>
              
              <View style={styles.employmentPeriodBadge}>
                <Text style={styles.employmentPeriodBadgeText}>{option.badge}</Text>
              </View>
              
              <Text style={styles.employmentPeriodLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'sortWage') {
      const sortWageOptions = [
        { key: 'hourly', label: t('filter.wageType.hourly'), icon: '⏰' },
        { key: 'daily', label: t('filter.wageType.daily'), icon: '📅' },
        { key: 'weekly', label: t('filter.wageType.weekly'), icon: '📆' },
        { key: 'monthly', label: t('filter.wageType.monthly'), icon: '🗓️' },
      ];

      const handleSortWageSelect = (key: string) => {
        setSelectedSortWage(selectedSortWage === key ? null : key);
      };

      const handleSortWageDirection = (key: string, direction: 'asc' | 'desc') => {
        setSortWageDirections(prev => ({
          ...prev,
          [key]: direction
        }));
      };

      return (
        <View style={styles.sortWageContainer}>
          {sortWageOptions.map((option) => (
            <View key={option.key} style={styles.sortWageRow}>
              <TouchableOpacity onPress={() => handleSortWageSelect(option.key)}>
                <View style={[
                  styles.sortWageRadioButton,
                  selectedSortWage === option.key && styles.sortWageActiveRadio
                ]}>
                  {selectedSortWage === option.key && <View style={styles.sortWageRadioInner} />}
                </View>
              </TouchableOpacity>
              
              <View style={styles.sortWageTextArea}>
                <View style={styles.sortWageIconContainer}>
                  <Text style={styles.sortWageIcon}>{option.icon}</Text>
                </View>
                <Text style={styles.sortWageLabel}>{option.label}</Text>
              </View>
              
              <View style={styles.sortWageDirectionButtons}>
                <TouchableOpacity 
                  style={[
                    styles.sortWageDirectionButton,
                    sortWageDirections[option.key] === 'asc' && styles.sortWageDirectionActive
                  ]}
                  onPress={() => handleSortWageDirection(option.key, 'asc')}
                >
                  <Text style={[
                    styles.sortWageDirectionIcon,
                    sortWageDirections[option.key] === 'asc' && styles.sortWageDirectionIconActive
                  ]}>△</Text>
                </TouchableOpacity>
                <TouchableOpacity 
                  style={[
                    styles.sortWageDirectionButton,
                    sortWageDirections[option.key] === 'desc' && styles.sortWageDirectionActive
                  ]}
                  onPress={() => handleSortWageDirection(option.key, 'desc')}
                >
                  <Text style={[
                    styles.sortWageDirectionIcon,
                    sortWageDirections[option.key] === 'desc' && styles.sortWageDirectionIconActive
                  ]}>▽</Text>
                </TouchableOpacity>
              </View>
            </View>
          ))}
        </View>
      );
    } else if (filterType === 'homeCommute') {
      const homeCommuteOptions = [
        { key: 'under_15min', label: t('modal.commuteTime.under15min'), value: '15 min ichida' },
        { key: '15_30min', label: t('modal.commuteTime.15_30min'), value: '15-30 min' },
        { key: '30_45min', label: t('modal.commuteTime.30_45min'), value: '30-45 min' },
        { key: '45_60min', label: t('modal.commuteTime.45_60min'), value: '45-60 min' },
        { key: 'over_60min', label: t('modal.commuteTime.over60min'), value: '60 min dan ko\'p' },
        { key: 'flexible', label: t('modal.commuteTime.flexible'), value: 'Kelishish mumkin' },
      ];

      const handleHomeCommuteSelect = (key: string) => {
        setSelectedHomeCommute(selectedHomeCommute === key ? null : key);
      };

      return (
        <View style={styles.homeCommuteContainer}>
          {homeCommuteOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.homeCommuteRow,
                selectedHomeCommute === option.key && styles.homeCommuteRowSelected
              ]}
              onPress={() => handleHomeCommuteSelect(option.key)}
            >
              <View style={[
                styles.homeCommuteRadioButton,
                selectedHomeCommute === option.key && styles.homeCommuteActiveRadio
              ]}>
                {selectedHomeCommute === option.key && <View style={styles.homeCommuteRadioInner} />}
              </View>
              
              <Text style={styles.homeCommuteLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'schoolCommute') {
      const schoolCommuteOptions = [
        { key: 'under_15min', label: t('modal.commuteTime.under15min'), value: '15 min ichida' },
        { key: '15_30min', label: t('modal.commuteTime.15_30min'), value: '15-30 min' },
        { key: '30_45min', label: t('modal.commuteTime.30_45min'), value: '30-45 min' },
        { key: '45_60min', label: t('modal.commuteTime.45_60min'), value: '45-60 min' },
        { key: 'over_60min', label: t('modal.commuteTime.over60min'), value: '60 min dan ko\'p' },
        { key: 'flexible', label: t('modal.commuteTime.flexible'), value: 'Kelishish mumkin' },
        { key: 'no_school', label: t('modal.commuteTime.noSchool'), value: 'Maktab kerak emas' },
      ];

      const handleSchoolCommuteSelect = (key: string) => {
        setSelectedSchoolCommute(selectedSchoolCommute === key ? null : key);
      };

      return (
        <View style={styles.schoolCommuteContainer}>
          {schoolCommuteOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.schoolCommuteRow,
                selectedSchoolCommute === option.key && styles.schoolCommuteRowSelected
              ]}
              onPress={() => handleSchoolCommuteSelect(option.key)}
            >
              <View style={[
                styles.schoolCommuteRadioButton,
                selectedSchoolCommute === option.key && styles.schoolCommuteActiveRadio
              ]}>
                {selectedSchoolCommute === option.key && <View style={styles.schoolCommuteRadioInner} />}
              </View>
              
              <Text style={styles.schoolCommuteLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    } else if (filterType === 'jobType') {
      const jobTypeOptions = getJobTypeOptions();
      
      const handleJobTypeSelect = (key: string) => {
        setSelectedJobType(selectedJobType === key ? null : key);
      };

      return (
        <View style={styles.jobTypeContainer}>
          {jobTypeOptions.map((option) => (
            <TouchableOpacity
              key={option.key}
              style={[
                styles.jobTypeRow,
                selectedJobType === option.key && styles.jobTypeRowSelected
              ]}
              onPress={() => handleJobTypeSelect(option.key)}
            >
              <View style={[
                styles.jobTypeRadioButton,
                selectedJobType === option.key && styles.jobTypeActiveRadio
              ]}>
                {selectedJobType === option.key && <View style={styles.jobTypeRadioInner} />}
              </View>
              
              <View style={styles.jobTypeIconContainer}>
                <Text style={styles.jobTypeIcon}>{option.icon}</Text>
              </View>
              
              <Text style={styles.jobTypeLabel}>{option.label}</Text>
            </TouchableOpacity>
          ))}
        </View>
      );
    }

    // Default case for other filter types
    const options = getOptions();
    return (
      <ScrollView 
        style={styles.optionsList}
        showsVerticalScrollIndicator={true}
        bounces={true}
      >
        {options.map((option) => (
          <TouchableOpacity
            key={option.key}
            style={[
              styles.optionItem,
              isSelected(option.key) && styles.optionItemSelected
            ]}
            onPress={() => toggleSelection(option.key)}
          >
            <Text style={[
              styles.optionText,
              isSelected(option.key) && styles.optionTextSelected
            ]}>
              {option.label}
            </Text>
            {isSelected(option.key) && (
              <Check size={20} color="#007AFF" />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    );
  };

  return (
    <View style={styles.overlay}>
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlayBackground} />
      </TouchableWithoutFeedback>
      
      <View 
        style={filterType === 'wage' ? styles.modalContainerWage : styles.modalContainer}
        pointerEvents="box-none"
      >
        <View style={styles.header}>
          <Text style={styles.title}>{title || getModalTitle()}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color="#007AFF" />
          </TouchableOpacity>
        </View>
        
        <View style={styles.scrollContainer} pointerEvents="box-none">
          <ScrollView 
            style={styles.content} 
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.scrollContent}
            nestedScrollEnabled={true}
            bounces={false}
            scrollEventThrottle={16}
          >
            {renderContent()}
          </ScrollView>
        </View>
        
        {(filterType === 'sortWage' || filterType === 'homeCommute' || filterType === 'schoolCommute' || filterType === 'wage' || filterType === 'jpLevel' || filterType === 'commutePerks' || filterType === 'workValues' || filterType === 'employmentType' || filterType === 'employmentPeriod' || filterType === 'jobType') && (
          <View style={styles.buttonContainer}>
            <TouchableOpacity style={styles.cancelButton} onPress={onClose}>
              <Text style={styles.cancelButtonText}>{t('filter.cancel')}</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
              <Text style={styles.saveButtonText}>{t('filter.save')}</Text>
            </TouchableOpacity>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000,
  },
  overlayBackground: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: width,
    height: height,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: Math.min(280, width * 0.7),
    height: Math.min(380, height * 0.6),
    zIndex: 2001,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  modalContainerWage: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    width: Math.min(380, width * 0.9),
    height: Math.min(500, height * 0.75),
    zIndex: 2001,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 12,
    elevation: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  closeButton: {
    padding: 4,
  },
  scrollContainer: {
    flex: 1,
    minHeight: 200,
  },
  content: {
    flexGrow: 1,
  },
  scrollContent: {
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 20,
    flexGrow: 1,
  },
  optionsList: {
    // Dynamic padding applied inline
  },
  optionItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 16,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
  },
  wageOptionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 6,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  optionItemSelected: {
    backgroundColor: '#E3F2FD',
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  optionText: {
    fontSize: 16,
    color: '#000000',
  },
  optionTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  wageContainer: {
    paddingHorizontal: 20,
  },
  wageLabel: {
    fontSize: 24,
    fontWeight: '600',
    textAlign: 'center',
    marginBottom: 30,
    color: '#000000',
  },
  sliderContainer: {
    marginBottom: 30,
  },
  sliderLabel: {
    fontSize: 16,
    marginBottom: 10,
    color: '#666666',
  },
  slider: {
    width: '100%',
    height: 40,
  },
  sliderThumb: {
    backgroundColor: '#007AFF',
    width: 20,
    height: 20,
  },
  applyButton: {
    backgroundColor: '#007AFF',
    borderRadius: 12,
    paddingVertical: 16,
    alignItems: 'center',
    marginTop: 20,
  },
  applyButtonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '600',
  },
  // Wage Modal Styles
  wageLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  wageRight: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  wageRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  wageActiveRadio: {
    borderColor: '#007AFF',
  },
  wageRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  wageDirectionButtons: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  wageDirectionButton: {
    padding: 4,
    minWidth: 20,
    alignItems: 'center',
    marginVertical: 1,
  },
  wageDirectionActive: {
    backgroundColor: '#007AFF',
    borderRadius: 4,
  },
  wageDirectionIcon: {
    fontSize: 12,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  wageDirectionIconActive: {
    color: '#FFFFFF',
  },
  wageIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  wageIcon: {
    fontSize: 14,
  },
  wageTextArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 12,
  },
  wageOptionLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
    marginRight: 10,
  },
  wageInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  wageInput: {
    flex: 1,
    height: 36,
    backgroundColor: '#F5F5F5',
    borderRadius: 6,
    paddingHorizontal: 12,
    marginRight: 8,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  wageInputText: {
    fontSize: 14,
    color: '#000000',
    flex: 1,
  },
  wageInputPlaceholder: {
    color: '#999999',
  },
  wageDropdownArrow: {
    fontSize: 12,
    color: '#666666',
  },
  wageUnit: {
    fontSize: 14,
    color: '#666666',
    fontWeight: '500',
  },
  wageDropdown: {
    position: 'absolute',
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    borderWidth: 1,
    borderColor: '#E5E5E5',
    maxHeight: 120,
    zIndex: 1000,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: 'hidden',
  },
  wageDropdownItem: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderBottomWidth: 0.5,
    borderBottomColor: '#F0F0F0',
    minHeight: 36,
    justifyContent: 'center',
  },
  wageDropdownText: {
    fontSize: 13,
    color: '#000000',
    textAlign: 'left',
  },
  // Job Type Styles
  jobTypeContainer: {
    paddingHorizontal: 20,
  },
  jobTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  jobTypeRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  jobTypeRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  jobTypeActiveRadio: {
    borderColor: '#007AFF',
  },
  jobTypeRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  jobTypeIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  jobTypeIcon: {
    fontSize: 14,
  },
  jobTypeLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Japanese Level Styles
  japaneseLevelContainer: {
    paddingHorizontal: 20,
  },
  japaneseLevelRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  japaneseLevelRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  japaneseLevelRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  japaneseLevelActiveRadio: {
    borderColor: '#007AFF',
  },
  japaneseLevelRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  japaneseLevelLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Commute Perks Styles
  commutePerksContainer: {
    paddingHorizontal: 20,
  },
  commutePerksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  commutePerksRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  commutePerksRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  commutePerksActiveRadio: {
    borderColor: '#007AFF',
  },
  commutePerksRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  commutePerksIconContainer: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  commutePerksIcon: {
    fontSize: 14,
  },
  commutePerksLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Work Values Styles
  workValuesContainer: {
    paddingHorizontal: 20,
  },
  workValuesRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  workValuesRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  workValuesRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  workValuesActiveRadio: {
    borderColor: '#007AFF',
  },
  workValuesRadioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
  },
  workValuesIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  workValuesIcon: {
    fontSize: 12,
  },
  workValuesLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Employment Type Styles
  employmentTypeContainer: {
    paddingHorizontal: 20,
  },
  employmentTypeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  employmentTypeRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  employmentTypeRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  employmentTypeActiveRadio: {
    borderColor: '#007AFF',
  },
  employmentTypeRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#FF9500',
  },
  employmentTypeLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Employment Period Styles
  employmentPeriodContainer: {
    paddingHorizontal: 20,
  },
  employmentPeriodRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  employmentPeriodRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  employmentPeriodRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  employmentPeriodActiveRadio: {
    borderColor: '#007AFF',
  },
  employmentPeriodRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  employmentPeriodBadge: {
    width: 60,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#D2B48C',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  employmentPeriodBadgeText: {
    fontSize: 8,
    color: '#8B4513',
    fontWeight: 'bold',
    textAlign: 'center',
    lineHeight: 10,
  },
  employmentPeriodLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Sort Wage Styles
  sortWageContainer: {
    paddingHorizontal: 16,
  },
  sortWageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginBottom: 2,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
  },
  sortWageRadioButton: {
    width: 16,
    height: 16,
    borderRadius: 8,
    borderWidth: 1.5,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  sortWageActiveRadio: {
    borderColor: '#007AFF',
  },
  sortWageRadioInner: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#007AFF',
  },
  sortWageTextArea: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginRight: 8,
  },
  sortWageIconContainer: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: '#fbf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  sortWageIcon: {
    fontSize: 12,
  },
  sortWageLabel: {
    fontSize: 14,
    color: '#000000',
    flex: 1,
  },
  sortWageDirectionButtons: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  sortWageDirectionButton: {
    padding: 2,
    minWidth: 16,
    alignItems: 'center',
    marginVertical: 1,
  },
  sortWageDirectionActive: {
    backgroundColor: '#007AFF',
    borderRadius: 3,
  },
  sortWageDirectionIcon: {
    fontSize: 10,
    color: '#007AFF',
    fontWeight: 'bold',
  },
  sortWageDirectionIconActive: {
    color: '#FFFFFF',
  },
  // Home Commute Styles
  homeCommuteContainer: {
    paddingHorizontal: 20,
  },
  homeCommuteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  homeCommuteRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  homeCommuteRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  homeCommuteActiveRadio: {
    borderColor: '#007AFF',
  },
  homeCommuteRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  homeCommuteLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // School Commute Styles
  schoolCommuteContainer: {
    paddingHorizontal: 20,
  },
  schoolCommuteRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 4,
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
  },
  schoolCommuteRowSelected: {
    backgroundColor: '#F0F0F0',
  },
  schoolCommuteRadioButton: {
    width: 18,
    height: 18,
    borderRadius: 9,
    borderWidth: 2,
    borderColor: '#C7C7CC',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  schoolCommuteActiveRadio: {
    borderColor: '#007AFF',
  },
  schoolCommuteRadioInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#007AFF',
  },
  schoolCommuteLabel: {
    fontSize: 16,
    color: '#000000',
    flex: 1,
  },
  // Button Styles
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderTopWidth: 1,
    borderTopColor: '#F2F2F7',
    backgroundColor: '#FFFFFF',
  },
  cancelButton: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    borderRadius: 8,
    paddingVertical: 12,
    marginRight: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  cancelButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '500',
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#007AFF',
    borderRadius: 8,
    paddingVertical: 12,
    marginLeft: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButtonText: {
    fontSize: 16,
    color: '#FFFFFF',
    fontWeight: '600',
  },
});
