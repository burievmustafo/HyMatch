import React, { useState } from 'react';
import { View, Text, StyleSheet, TextInput, TouchableOpacity, ScrollView } from 'react-native';
import { Icon, IconSets } from './IconSet';
import { colors } from '@/types/colors';
import { User } from '@/types/User';
import { DropdownModal } from './DropdownModal';
import { useLanguage } from '@/contexts/LanguageContext';

interface ProfileFormProps {
  user: Partial<User>;
  onUpdate: (updates: Partial<User>) => void;
}

export function ProfileForm({ user, onUpdate }: ProfileFormProps) {
  const { t } = useLanguage();
  const [formData, setFormData] = useState<Partial<User>>(user);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string>('');

  const updateField = (field: keyof User, value: any) => {
    const newData = { ...formData, [field]: value };
    setFormData(newData);
    onUpdate(newData);
  };

  // Japanese cities for dropdown
  const japaneseCities = [
    '渋谷区',
    '新宿区',
    '港区',
    '千代田区',
    '中央区',
    '文京区',
    '台東区',
    '墨田区',
    '江東区',
    '品川区'
  ];

  const openDropdown = (field: string) => {
    console.log('Opening dropdown for field:', field);
    setActiveDropdown(field);
    setDropdownVisible(true);
    console.log('Dropdown state set to visible:', true);
  };

  const handleDropdownSelect = (value: string) => {
    if (activeDropdown === 'city') {
      updateField('city', value);
    } else if (activeDropdown === 'gender') {
      updateField('gender', value);
    } else if (activeDropdown === 'japaneseLevel') {
      updateField('japaneseLevel', value);
    } else if (activeDropdown === 'prefecture') {
      updateField('prefecture', value);
    }
    setDropdownVisible(false);
  };

  const renderField = (
    iconName: string,
    label: string,
    field: keyof User,
    placeholder: string,
    required: boolean = false,
    keyboardType: 'default' | 'numeric' | 'email-address' | 'phone-pad' = 'default',
    multiline: boolean = false
  ) => (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldHeader}>
        <Icon name={iconName} size={20} color={IconSets.profile[iconName as keyof typeof IconSets.profile]?.color || colors.primary} />
        <Text style={styles.fieldLabel}>
          {label} {required && '*'}
        </Text>
      </View>
      <TextInput
        style={[
          styles.input,
          multiline && styles.multilineInput
        ]}
        value={formData[field]?.toString() || ''}
        onChangeText={(text) => updateField(field, text)}
        placeholder={placeholder}
        keyboardType={keyboardType}
        multiline={multiline}
        numberOfLines={multiline ? 3 : 1}
      />
    </View>
  );

  const renderDropdown = (
    iconName: string,
    label: string,
    field: keyof User,
    options: Array<{ key: string; label: string }>,
    required: boolean = false
  ) => (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldHeader}>
        <Icon name={iconName} size={20} color={IconSets.profile[iconName as keyof typeof IconSets.profile]?.color || colors.primary} />
        <Text style={styles.fieldLabel}>
          {label} {required && '*'}
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.dropdownContainer}
        onPress={() => openDropdown(field)}
      >
        <Text style={[
          styles.dropdownText,
          !formData[field] && styles.placeholderText
        ]}>
          {formData[field]?.toString() || t('modal.selectPlease')}
        </Text>
        <Icon name="chevron-down" size={16} color={colors.gray[400]} />
      </TouchableOpacity>
    </View>
  );

  const renderCityDropdown = (
    iconName: string,
    label: string,
    field: keyof User,
    required: boolean = false
  ) => (
    <View style={styles.fieldContainer}>
      <View style={styles.fieldHeader}>
        <Icon name={iconName} size={20} color={IconSets.profile[iconName as keyof typeof IconSets.profile]?.color || colors.primary} />
        <Text style={styles.fieldLabel}>
          {label} {required && '*'}
        </Text>
      </View>
      <TouchableOpacity 
        style={styles.dropdownContainer}
        onPress={() => openDropdown('city')}
      >
        <Text style={[
          styles.dropdownText,
          !formData[field] && styles.placeholderText
        ]}>
          {formData[field]?.toString() || t('modal.selectPlease')}
        </Text>
        <Icon name="chevron-down" size={16} color={colors.gray[400]} />
      </TouchableOpacity>
    </View>
  );

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      {/* Basic Information Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('modal.basicInfo')}</Text>
        
        {/* Name */}
        {renderField('user', t('profile.firstName'), 'firstName', t('profile.firstName'), true)}
        {renderField('user', t('profile.lastName'), 'lastName', t('profile.lastName'), true)}
        
        {/* Age and Gender */}
        <View style={styles.row}>
          <View style={styles.halfField}>
            {renderField('calendar', t('profile.age'), 'age', t('profile.age'), false, 'numeric')}
          </View>
          <View style={styles.halfField}>
            {renderDropdown('user', t('profile.gender'), 'gender', [
              { key: 'male', label: t('dropdown.male') },
              { key: 'female', label: t('dropdown.female') },
              { key: 'other', label: t('dropdown.other') }
            ])}
          </View>
        </View>
        
        {/* Nationality */}
        {renderField('globe', t('profile.nationality'), 'nationality', t('profile.nationality'))}
      </View>

      {/* Contact Information Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('modal.contactInfo')}</Text>
        
        {renderField('phone', t('profile.phone'), 'phone', t('profile.phone'), true, 'phone-pad')}
        {renderField('mail', t('profile.email'), 'email', t('profile.email'), true, 'email-address')}
      </View>

      {/* Address Information Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('modal.addressInfo')}</Text>
        
        <View style={styles.row}>
          <View style={styles.halfField}>
            {renderField('map-pin', t('profile.postalCode'), 'postalCode', '123-4567', false, 'numeric')}
          </View>
          <View style={styles.halfField}>
            {renderDropdown('map-pin', t('profile.prefecture'), 'prefecture', [
              { key: 'tokyo', label: t('dropdown.tokyo') },
              { key: 'osaka', label: t('dropdown.osaka') },
              { key: 'kyoto', label: t('dropdown.kyoto') }
            ])}
          </View>
        </View>
        
        <View style={styles.fieldContainer}>
          <View style={styles.fieldHeader}>
            <Text style={styles.cityIcon}>{t('profile.cityIcon')}</Text>
            <Text style={styles.fieldLabel}>{t('profile.city')}</Text>
          </View>
          <TouchableOpacity 
            style={styles.dropdownContainer}
            onPress={() => {
              console.log('City dropdown pressed');
              openDropdown('city');
            }}
          >
            <Text style={[
              styles.dropdownText,
              !formData.city && styles.placeholderText
            ]}>
              {formData.city || t('modal.selectPlease')}
            </Text>
            <Text style={styles.closeIcon}>×</Text>
          </TouchableOpacity>
        </View>
        {renderField('map-pin', t('profile.address'), 'address', '1-2-3 渋谷, 東京', false, 'default', true)}
      </View>

      {/* Transportation Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('profile.transportation')}</Text>
        
        <View style={styles.row}>
          <View style={styles.halfField}>
            {renderField('home', t('profile.nearestStationHome'), 'nearestStationHome', '渋谷駅')}
          </View>
          <View style={styles.halfField}>
            {renderField('clock', t('modal.walkTimeHome'), 'walkTimeHome', `10${t('modal.walkTimeMinutes')}`, false, 'numeric')}
          </View>
        </View>
        
        <View style={styles.row}>
          <View style={styles.halfField}>
            {renderField('building', t('profile.nearestStationSchool'), 'nearestStationSchool', '新宿駅')}
          </View>
          <View style={styles.halfField}>
            {renderField('clock', t('modal.walkTimeSchool'), 'walkTimeSchool', `15${t('modal.walkTimeMinutes')}`, false, 'numeric')}
          </View>
        </View>
      </View>

      {/* Work Preferences Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{t('profile.workPreferences')}</Text>
        
        {renderDropdown('message-circle', t('profile.japaneseLevel'), 'japaneseLevel', [
          { key: 'N1', label: t('filter.jpLevel.N1') },
          { key: 'N2', label: t('filter.jpLevel.N2') },
          { key: 'N3', label: t('filter.jpLevel.N3') },
          { key: 'N4', label: t('filter.jpLevel.N4') },
          { key: 'N5', label: t('filter.jpLevel.N5') }
        ])}
        
        {renderField('file-text', t('profile.visaType'), 'visaType', t('profile.visaTypePlaceholder'))}
        {renderField('file-text', t('profile.workExperience'), 'workExperience', t('profile.workExperiencePlaceholder'), false, 'default', true)}
      </View>

      {/* Dropdown Modal */}
      <DropdownModal
        visible={dropdownVisible}
        onClose={() => {
          console.log('Closing dropdown modal');
          setDropdownVisible(false);
        }}
        title={
          activeDropdown === 'city' ? t('dropdown.selectCity') :
          activeDropdown === 'gender' ? t('dropdown.selectGender') :
          activeDropdown === 'japaneseLevel' ? t('dropdown.selectJapaneseLevel') :
          activeDropdown === 'prefecture' ? t('modal.selectPrefecture') :
          t('modal.selectPlease')
        }
        options={
          activeDropdown === 'city' ? japaneseCities :
          activeDropdown === 'gender' ? [t('dropdown.male'), t('dropdown.female'), t('dropdown.other')] :
          activeDropdown === 'japaneseLevel' ? [t('filter.jpLevel.N1'), t('filter.jpLevel.N2'), t('filter.jpLevel.N3'), t('filter.jpLevel.N4'), t('filter.jpLevel.N5')] :
          activeDropdown === 'prefecture' ? [t('dropdown.tokyo'), t('dropdown.osaka'), t('dropdown.kyoto')] :
          []
        }
        selectedValue={
          activeDropdown === 'city' ? (formData.city || '') :
          activeDropdown === 'gender' ? (formData.gender || '') :
          activeDropdown === 'japaneseLevel' ? (formData.japaneseLevel || '') :
          activeDropdown === 'prefecture' ? (formData.prefecture || '') :
          ''
        }
        onSelect={(value) => {
          console.log('Selected value:', value, 'for field:', activeDropdown);
          handleDropdownSelect(value);
        }}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  section: {
    marginBottom: 32,
  },
  sectionTitle: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    marginBottom: 20,
  },
  fieldContainer: {
    marginBottom: 16,
  },
  fieldHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  fieldLabel: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: colors.text,
    marginLeft: 8,
  },
  input: {
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: colors.text,
  },
  multilineInput: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  dropdownContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.card,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: 14,
    minHeight: 52,
  },
  dropdownText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: colors.text,
    flex: 1,
  },
  placeholderText: {
    color: colors.gray[400],
  },
  cityIcon: {
    fontSize: 20,
    fontFamily: 'Inter-Bold',
    color: colors.primary,
    marginRight: 8,
  },
  closeIcon: {
    fontSize: 24,
    fontFamily: 'Inter-Regular',
    color: colors.gray[400],
  },
  row: {
    flexDirection: 'row',
    gap: 12,
  },
  halfField: {
    flex: 1,
  },
}); 