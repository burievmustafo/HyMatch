import React, { useState, useEffect } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  SafeAreaView, 
  ScrollView, 
  TouchableOpacity, 
  TextInput, 
  Alert, 
  Image,
  KeyboardAvoidingView,
  Platform
} from 'react-native';
import { AgePickerModal } from '@/components/AgePickerModal';
import { NationalityPickerModal } from '@/components/NationalityPickerModal';
import { PrefecturePickerModal } from '@/components/PrefecturePickerModal';
import { StationPickerModal } from '@/components/StationPickerModal';
import { WalkTimePickerModal } from '@/components/WalkTimePickerModal';
import { DropdownModal } from '@/components/DropdownModal';
import { Country, countries } from '@/data/countries';
import { Station, stations } from '@/data/stations';
import { Prefecture, prefectures } from '@/data/prefectures';
import { useRouter } from 'expo-router';
import * as ImagePicker from 'expo-image-picker';
import { manipulateAsync, SaveFormat } from 'expo-image-manipulator';
import { useUser } from '@/contexts/UserContext';
import { useLanguage } from '@/contexts/LanguageContext';
import * as Sharing from 'expo-sharing';
import {
  X,
  Camera as CameraIcon,
  Upload,
  ChevronDown,
  User as UserIcon,
  Globe,
  MapPin,
  Home,
  Building,
  Mail,
  Phone,
  Calendar,
  Clock,
  Star,
  Award
} from 'lucide-react-native';

interface FormData {
  name: string;
  age: string;
  nationality: string;
  gender: 'male' | 'female' | 'other';
  homeStation: string;
  homeWalkTime: string;
  schoolStation: string;
  schoolWalkTime: string;
  postalCode: string;
  prefecture: string;
  city: string;
  district: string;
  building: string;
  phone: string;
  email: string;
  visaType: string;
  validPeriod: string;
  qualificationDate: string;
  japaneseLevel: string;
  workDays: string[];
  workTimeStart: string;
  workTimeEnd: string;
  workType: string;
  jobCategory: string;
  experience: string;
  comments: string;
}

export default function ProfileRegistrationForm() {
  const router = useRouter();
  const { setUser } = useUser();
  const { t, language } = useLanguage();

  // Base64 encoding polyfill for React Native
  const btoa = (str: string) => {
    try {
      return Buffer.from(str, 'binary').toString('base64');
    } catch {
      // Fallback for environments without Buffer
      return btoa ? btoa(str) : str;
    }
  };

  const [isAgePickerVisible, setIsAgePickerVisible] = useState(false);
  const [isNationalityPickerVisible, setIsNationalityPickerVisible] = useState(false);
  const [isHomeStationPickerVisible, setIsHomeStationPickerVisible] = useState(false);
  const [isSchoolStationPickerVisible, setIsSchoolStationPickerVisible] = useState(false);
  const [isHomeWalkTimePickerVisible, setIsHomeWalkTimePickerVisible] = useState(false);
  const [isSchoolWalkTimePickerVisible, setIsSchoolWalkTimePickerVisible] = useState(false);
  const [isPrefecturePickerVisible, setIsPrefecturePickerVisible] = useState(false);
  const [hasGalleryPermission, setHasGalleryPermission] = useState<boolean>(false);
  const [hasCameraPermission, setHasCameraPermission] = useState<boolean>(false);
  const [image, setImage] = useState<string | null>(null);

  useEffect(() => {
    (async () => {
      const galleryStatus = await ImagePicker.requestMediaLibraryPermissionsAsync();
      setHasGalleryPermission(galleryStatus.status === 'granted');
      
      const cameraStatus = await ImagePicker.requestCameraPermissionsAsync();
      setHasCameraPermission(cameraStatus.status === 'granted');
    })();
  }, []);

  const pickImage = async () => {
    if (!hasGalleryPermission) {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'ギャラリーへのアクセス許可が必要です');
        return;
      }
      setHasGalleryPermission(true);
    }

    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      // Compress and resize the image
      const manipResult = await manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 400 } }],
        { compress: 0.7, format: SaveFormat.JPEG }
      );
      setImage(manipResult.uri);
    }
  };

  const takePhoto = async () => {
    if (!hasCameraPermission) {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission required', 'カメラへのアクセス許可が必要です');
        return;
      }
      setHasCameraPermission(true);
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      aspect: [1, 1],
      quality: 1,
    });

    if (!result.canceled) {
      // Compress and resize the image
      const manipResult = await manipulateAsync(
        result.assets[0].uri,
        [{ resize: { width: 400 } }],
        { compress: 0.7, format: SaveFormat.JPEG }
      );
      setImage(manipResult.uri);
    }
  };

  const [selectedCountry, setSelectedCountry] = useState<Country | undefined>(
    countries.find(c => c.name_ja === '日本')
  );

  const [formData, setFormData] = useState<FormData>({
    name: '',
    age: '18',
    nationality: 'Japan',
    gender: 'other',
    homeStation: '',
    homeWalkTime: '',
    schoolStation: '',
    schoolWalkTime: '',
    postalCode: '0000000',
    prefecture: '',
    city: '',
    district: '',
    building: '',
    phone: '',
    email: '',
    visaType: '',
    validPeriod: '',
    qualificationDate: '',
    japaneseLevel: '',
    workDays: [],
    workTimeStart: '',
    workTimeEnd: '',
    workType: '',
    jobCategory: '',
    experience: '',
    comments: ''
  });

  const [warnImgError, setWarnImgError] = useState(false);
  const [isCityDropdownVisible, setIsCityDropdownVisible] = useState(false);
  const [isDistrictDropdownVisible, setIsDistrictDropdownVisible] = useState(false);
  const [isVisaTypeDropdownVisible, setIsVisaTypeDropdownVisible] = useState(false);
  const [isQualificationDateDropdownVisible, setIsQualificationDateDropdownVisible] = useState(false);
  const [isJapaneseLevelDropdownVisible, setIsJapaneseLevelDropdownVisible] = useState(false);
  const [isWorkTimeStartDropdownVisible, setIsWorkTimeStartDropdownVisible] = useState(false);
  const [isWorkTimeEndDropdownVisible, setIsWorkTimeEndDropdownVisible] = useState(false);
  const [isWorkTypeDropdownVisible, setIsWorkTypeDropdownVisible] = useState(false);
  const [isJobCategoryDropdownVisible, setIsJobCategoryDropdownVisible] = useState(false);

  // Japanese cities for dropdown
  const japaneseCities = [
    t('cities.shibuya'),
    t('cities.shinjuku'),
    t('cities.minato'),
    t('cities.chiyoda'),
    t('cities.chuo'),
    t('cities.bunkyo'),
    t('cities.taito'),
    t('cities.sumida'),
    t('cities.koto'),
    t('cities.shinagawa')
  ];

  // Japanese districts for dropdown
  const districtOptions = [
    t('districts.shibuya'),
    t('districts.shinjuku'),
    t('districts.minato'),
    t('districts.chiyoda'),
    t('districts.chuo'),
    t('districts.bunkyo'),
    t('districts.taito'),
    t('districts.sumida'),
    t('districts.koto'),
    t('districts.shinagawa'),
    t('districts.meguro'),
    t('districts.ota'),
    t('districts.setagaya'),
    t('districts.suginami'),
    t('districts.nakano'),
    t('districts.nerima'),
    t('districts.toshima'),
    t('districts.kita'),
    t('districts.arakawa'),
    t('districts.adachi'),
    t('districts.katsushika'),
    t('districts.edogawa')
  ];

  // Japanese visa types for dropdown
  const japaneseVisaTypes = [
    t('visa.student'),
    t('visa.work'),
    t('visa.spouse'),
    t('visa.permanent'),
    t('visa.longTerm'),
    t('visa.shortTerm'),
    t('visa.workingHoliday'),
    t('visa.highlySkilled'),
    t('visa.specifiedSkills'),
    t('visa.technicalIntern'),
    t('visa.culturalActivities'),
    t('visa.tourist'),
    t('visa.business'),
    t('visa.familyStay'),
    t('visa.other')
  ];

  // Qualification dates for dropdown
  const qualificationDates = [
    t('qualificationDates.march2024'),
    t('qualificationDates.april2024'),
    t('qualificationDates.may2024'),
    t('qualificationDates.june2024'),
    t('qualificationDates.july2024'),
    t('qualificationDates.august2024'),
    t('qualificationDates.september2024'),
    t('qualificationDates.october2024'),
    t('qualificationDates.november2024'),
    t('qualificationDates.december2024'),
    t('qualificationDates.january2025'),
    t('qualificationDates.february2025'),
    t('qualificationDates.march2025'),
    t('qualificationDates.april2025'),
    t('qualificationDates.may2025')
  ];

  // Japanese levels for dropdown
  const japaneseLevels = [
    'N5',
    'N4',
    'N3',
    'N2',
    'N1'
  ];

  // Work time options for dropdown
  const workTimeOptions = [
    '09:00',
    '09:30',
    '10:00',
    '10:30',
    '11:00',
    '11:30',
    '12:00',
    '12:30',
    '13:00',
    '13:30',
    '14:00',
    '14:30',
    '15:00',
    '15:30',
    '16:00',
    '16:30',
    '17:00',
    '17:30',
    '18:00',
    '18:30',
    '19:00',
    '19:30',
    '20:00',
    '20:30',
    '21:00',
    '21:30',
    '22:00',
    '22:30',
    '23:00',
    '23:30'
  ];

  // Work types for dropdown
  const workTypes = [
    t('workTypes.fulltime'),
    t('workTypes.contract'),
    t('workTypes.parttime'),
    t('workTypes.arbaito'),
    t('workTypes.dispatch'),
    t('workTypes.contractWork'),
    t('workTypes.intern'),
    t('workTypes.freelance'),
    t('workTypes.other')
  ];

  // Job categories for dropdown
  const jobCategories = [
    t('jobCategories.it'),
    t('jobCategories.sales'),
    t('jobCategories.office'),
    t('jobCategories.retail'),
    t('jobCategories.food'),
    t('jobCategories.manufacturing'),
    t('jobCategories.medical'),
    t('jobCategories.education'),
    t('jobCategories.finance'),
    t('jobCategories.construction'),
    t('jobCategories.logistics'),
    t('jobCategories.media'),
    t('jobCategories.other')
  ];

  const workDayOptions = [
    { key: 'MON', label: t('workDays.mon') },
    { key: 'TUE', label: t('workDays.tue') },
    { key: 'WED', label: t('workDays.wed') },
    { key: 'THU', label: t('workDays.thu') },
    { key: 'FRI', label: t('workDays.fri') },
    { key: 'SAT', label: t('workDays.sat') },
    { key: 'SUN', label: t('workDays.sun') }
  ];

  const toggleWorkDay = (day: string) => {
    setFormData(prev => ({
      ...prev,
      workDays: prev.workDays.includes(day)
        ? prev.workDays.filter(d => d !== day)
        : [...prev.workDays, day]
    }));
  };

  const updateFormData = (field: keyof FormData, value: string | string[]) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSelectCountry = (country: Country) => {
    setSelectedCountry(country);
    updateFormData('nationality', country.name);
  };

  const handleSelectHomeStation = (station: Station) => {
    updateFormData('homeStation', station.id);
  };

  const handleSelectSchoolStation = (station: Station) => {
    updateFormData('schoolStation', station.id);
  };

  const getStationDisplayName = (stationId: string) => {
    const station = stations.find(s => s.id === stationId);
    if (!station) return t('profile.selectStation');
    
    return language === 'ja' ? station.name_jp : 
           language === 'uz' ? station.name_uz : 
           station.name;
  };

  const parseWalkTime = (walkTime: string) => {
    if (!walkTime) return 5;
    // Remove any non-numeric characters and parse
    const numericValue = parseInt(walkTime.replace(/[^\d]/g, ''));
    return numericValue || 5;
  };

  const handleSelectPrefecture = (pref: Prefecture) => {
    updateFormData('prefecture', pref.name_jp);
    setIsPrefecturePickerVisible(false);
  };

  const handleAutoFillAddress = () => {
    const randomPostalCode = Math.floor(1000000 + Math.random() * 9000000).toString();
    updateFormData('postalCode', randomPostalCode);
  };

  const handleSave = () => {
    // Create user object from form data
    const userData = {
      id: '1', // Generate unique ID
      firstName: formData.name.split(' ')[0] || formData.name,
      lastName: formData.name.split(' ').slice(1).join(' ') || '',
      age: parseInt(formData.age) || 18,
      gender: formData.gender,
      nationality: formData.nationality,
      profilePicture: image || undefined,
      nearestStationHome: getStationDisplayName(formData.homeStation),
      walkTimeHome: parseWalkTime(formData.homeWalkTime),
      nearestStationSchool: getStationDisplayName(formData.schoolStation),
      walkTimeSchool: parseWalkTime(formData.schoolWalkTime),
      postalCode: formData.postalCode,
      prefecture: formData.prefecture,
      city: formData.city,
      district1: formData.district,
      district2: undefined,
      buildingName: formData.building,
      address: `${formData.prefecture} ${formData.city} ${formData.district} ${formData.building}`,
      email: formData.email,
      phone: formData.phone,
      visaType: formData.visaType,
      residencePhoto: undefined,
      residenceChangePlans: undefined,
      certificatePhoto: undefined,
      visaStatusImage: undefined,
      japaneseLevel: formData.japaneseLevel as 'N1' | 'N2' | 'N3' | 'N4' | 'N5',
      preferredDays: formData.workDays,
      preferredJobTypes: [formData.workType].filter(Boolean),
      currentJob: undefined,
      desiredJob: formData.jobCategory,
      workExperience: formData.experience,
      isProfileComplete: true
    };

    // Save user data to context
    setUser(userData);

    // Show success message
    Alert.alert(
      '保存完了', 
      'プロフィールが保存されました。プロフィール画面に移動します。',
      [
        {
          text: 'OK',
          onPress: () => {
            // Navigate to profile screen
            router.push('/profile');
          }
        }
      ]
    );
  };

  const handleConfirmDownload = async () => {
    try {
      // Create profile data as text
      const profileText = `
=== プロフィール情報 ===

【基本情報】
名前: ${formData.name}
年齢: ${formData.age}歳
国籍: ${formData.nationality}
性別: ${formData.gender === 'male' ? '男性' : formData.gender === 'female' ? '女性' : 'その他'}

【住所情報】
郵便番号: ${formData.postalCode}
都道府県: ${formData.prefecture}
市区町村: ${formData.city}
地区: ${formData.district}
建物: ${formData.building}

【連絡先】
電話番号: ${formData.phone}
メールアドレス: ${formData.email}

【ビザ情報】
ビザタイプ: ${formData.visaType}
有効期間: ${formData.validPeriod}
資格取得予定日: ${formData.qualificationDate}

【日本語・スキル】
日本語レベル: ${formData.japaneseLevel}

【勤務条件】
希望勤務日: ${formData.workDays.map(day => {
  const dayMap: { [key: string]: string } = {
    'MON': '月', 'TUE': '火', 'WED': '水', 'THU': '木',
    'FRI': '金', 'SAT': '土', 'SUN': '日'
  };
  return dayMap[day] || day;
}).join(', ')}
勤務時間: ${formData.workTimeStart} 〜 ${formData.workTimeEnd}
勤務形態: ${formData.workType}
職種: ${formData.jobCategory}

【経験・スキル】
${formData.experience}

=== 作成日時: ${new Date().toLocaleString('ja-JP')} ===
      `.trim();

      // Check if sharing is available
      if (await Sharing.isAvailableAsync()) {
        // Share text directly using clipboard
        try {
          await Sharing.shareAsync('data:text/plain;base64,' + btoa(profileText), {
            mimeType: 'text/plain',
            dialogTitle: 'プロフィールをダウンロード',
            UTI: 'public.plain-text'
          });
        } catch (shareError) {
          // If sharing fails, show in alert
          Alert.alert(
            'プロフィール情報', 
            profileText,
            [
              {
                text: 'コピー',
                onPress: () => {
                  console.log('Profile copied to clipboard:', profileText);
                }
              },
              { text: 'OK' }
            ]
          );
        }
      } else {
        // Fallback: show profile text in alert
        Alert.alert(
          'プロフィール情報', 
          profileText,
          [
            {
              text: 'コピー',
              onPress: () => {
                console.log('Profile copied to clipboard:', profileText);
              }
            },
            { text: 'OK' }
          ]
        );
      }

    } catch (error) {
      console.error('Download error:', error);
      Alert.alert(
        'エラー', 
        'プロフィールのダウンロード中にエラーが発生しました。',
        [{ text: 'OK' }]
      );
    }
  };

  const handleWarningPress = () => {
    Alert.alert(
      '⚠️ プロフィール未完成',
      'プロフィールを完全に記入してください。\n\n必須項目：\n• 基本情報（氏名、年齢、国籍）\n• 連絡先（電話番号、メールアドレス）\n• 住所情報\n• ビザ情報\n• 希望勤務条件\n\nすべての項目を入力することで、より良い求人マッチングが可能になります。',
      [
        { text: 'OK', style: 'default' }
      ]
    );
  };

  const handleNameInfoPress = () => {
    Alert.alert(
      t('alert.nameInfo.title'),
      t('alert.nameInfo.message'),
      [
        { text: t('profileEdit.ok'), style: 'default' }
      ]
    );
  };

  const handleAgeInfoPress = () => {
    Alert.alert(
      t('alert.ageInfo.title'),
      t('alert.ageInfo.message'),
      [
        { text: t('profileEdit.ok'), style: 'default' }
      ]
    );
  };

  const handleNationalityInfoPress = () => {
    Alert.alert(
      t('alert.nationalityInfo.title'),
      t('alert.nationalityInfo.message'),
      [
        { text: t('profileEdit.ok'), style: 'default' }
      ]
    );
  };

  const handleGenderInfoPress = () => {
    Alert.alert(
      t('alert.genderInfo.title'),
      t('alert.genderInfo.message'),
      [
        { text: t('profileEdit.ok'), style: 'default' }
      ]
    );
  };

  const handleHomeStationInfoPress = () => {
    Alert.alert(
      t('alert.homeStation.title'),
      t('alert.homeStation.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleSchoolStationInfoPress = () => {
    Alert.alert(
      t('alert.schoolStation.title'),
      t('alert.schoolStation.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handlePostalCodeInfoPress = () => {
    Alert.alert(
      t('alert.postalCode.title'),
      t('alert.postalCode.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handlePrefectureInfoPress = () => {
    Alert.alert(
      t('alert.prefecture.title'),
      t('alert.prefecture.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleCityInfoPress = () => {
    Alert.alert(
      t('alert.city.title'),
      t('alert.city.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleDistrictInfoPress = () => {
    Alert.alert(
      t('alert.district.title'),
      t('alert.district.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleBuildingInfoPress = () => {
    Alert.alert(
      t('alert.building.title'),
      t('alert.building.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handlePhoneInfoPress = () => {
    Alert.alert(
      t('alert.phone.title'),
      t('alert.phone.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleEmailInfoPress = () => {
    Alert.alert(
      t('alert.email.title'),
      t('alert.email.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleVisaInfoPress = () => {
    Alert.alert(
      t('alert.visa.title'),
      t('alert.visa.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleQualificationInfoPress = () => {
    Alert.alert(
      t('alert.qualification.title'),
      t('alert.qualification.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleJapaneseLevelInfoPress = () => {
    Alert.alert(
      t('alert.japaneseLevel.title'),
      t('alert.japaneseLevel.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleWorkDaysInfoPress = () => {
    Alert.alert(
      t('alert.workDays.title'),
      t('alert.workDays.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleWorkTimeInfoPress = () => {
    Alert.alert(
      t('alert.workTime.title'),
      t('alert.workTime.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleWorkTypeInfoPress = () => {
    Alert.alert(
      t('alert.workType.title'),
      t('alert.workType.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleJobCategoryInfoPress = () => {
    Alert.alert(
      t('alert.jobCategory.title'),
      t('alert.jobCategory.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const handleExperienceInfoPress = () => {
    Alert.alert(
      t('alert.experience.title'),
      t('alert.experience.message'),
      [{ text: t('profileEdit.ok'), style: 'default' }]
    );
  };

  const renderFormRow = (
    icon: React.ReactNode,
    children: React.ReactNode,
    style?: any
  ) => (
    <View style={[styles.formRow, style]}>
      <View style={styles.iconContainer}>
        {icon}
      </View>
      <View style={styles.inputContainer}>
        {children}
      </View>
    </View>
  );

  const renderDropdown = (
    placeholder: string,
    value: string,
    onPress: () => void
  ) => (
    <TouchableOpacity style={styles.dropdown} onPress={onPress}>
      <Text style={[styles.dropdownText, !value && styles.placeholderText]}>
        {value || placeholder}
      </Text>
      <ChevronDown size={20} color="#666" />
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <TouchableOpacity style={styles.warningIcon} onPress={handleWarningPress}>
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.warningImage}
              resizeMode="contain"
            />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>{t('profile.registrationTitle')}</Text>
        </View>
        <TouchableOpacity onPress={() => router.back()}>
          <X size={24} color="#333" />
        </TouchableOpacity>
      </View>

      <KeyboardAvoidingView 
        style={styles.keyboardAvoidingView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={Platform.OS === 'ios' ? 0 : 20}
      >
        <ScrollView 
          style={styles.scrollView} 
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
          contentContainerStyle={styles.scrollViewContent}
        >
        {/* Profile Picture Section */}
        <View style={styles.profileSection}>
          <View style={styles.profileImageContainer}>
            {image ? (
              <Image 
                source={{ uri: image }} 
                style={styles.profileImage}
                resizeMode="cover"
              />
            ) : (
              <UserIcon size={40} color="#999" />
            )}
          </View>
          <View style={styles.profileButtons}>
            <TouchableOpacity 
              style={styles.profileButton} 
              onPress={takePhoto}
            >
              <CameraIcon size={20} color="#fff" />
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.profileButtonSecondary} 
              onPress={pickImage}
            >
              <Upload size={20} color="#fff" />
            </TouchableOpacity>
          </View>
        </View>

        {/* Form Fields */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleNameInfoPress}>
            <Image 
              source={require('../../assets/images/icon/man.png')} 
              style={{width: 24, height: 24}}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TextInput
            style={styles.textInput}
            value={formData.name}
            onChangeText={(text) => updateFormData('name', text)}
            placeholder={t('profile.firstName')}
          />
        )}

        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleAgeInfoPress}>
            <Image 
              source={require('../../assets/images/icon/cake.png')} 
              style={{width: 24, height: 24}}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            '18',
            formData.age,
            () => setIsAgePickerVisible(true)
          )
        )}

        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleNationalityInfoPress}>
            <Image 
              source={require('../../assets/images/icon/earth.png')} 
              style={{width: 24, height: 24}}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TouchableOpacity style={styles.dropdown} onPress={() => setIsNationalityPickerVisible(true)}>
            <View style={styles.nationalityRow}>
              <Text style={styles.flag}>{selectedCountry?.flag}</Text>
              <Text style={styles.dropdownText}>
                {selectedCountry ? 
                  (language === 'ja' ? selectedCountry.name_ja : 
                   language === 'uz' ? selectedCountry.name_uz : 
                   selectedCountry.name) : 
                  t('profile.selectNationality')
                }
              </Text>
            </View>
            <ChevronDown size={20} color="#666" />
          </TouchableOpacity>
        )}

        {/* Gender Selection */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleGenderInfoPress}>
            <Image 
              source={require('../../assets/images/icon/gender.png')} 
              style={{width: 24, height: 24}}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.genderContainer}>
            <TouchableOpacity
              style={[
                styles.genderButton,
                formData.gender === 'male' && styles.genderButtonActive
              ]}
              onPress={() => updateFormData('gender', 'male')}
            >
              <Image 
                source={require('../../assets/images/icon/male.png')} 
                style={styles.genderImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.genderButton,
                formData.gender === 'female' && styles.genderButtonActive
              ]}
              onPress={() => updateFormData('gender', 'female')}
            >
              <Image 
                source={require('../../assets/images/icon/femenine.png')} 
                style={styles.genderImage}
                resizeMode="contain"
              />
            </TouchableOpacity>
            <TouchableOpacity
              style={[
                styles.genderButton,
                styles.otherButton,
                formData.gender === 'other' && styles.genderButtonActive
              ]}
              onPress={() => updateFormData('gender', 'other')}
            >
              <Text style={styles.otherText}>{t('profileEdit.other')}</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Home Station */}
        {renderFormRow(
          <TouchableOpacity style={styles.homeStationIconContainer} onPress={handleHomeStationInfoPress}>
            <Image
              source={require('../../assets/images/icon/house.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/train.png')}
              style={styles.subIcon}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.stationRow}>
            {renderDropdown(
              getStationDisplayName(formData.homeStation),
              formData.homeStation,
              () => setIsHomeStationPickerVisible(true)
            )}
            <View style={styles.walkTimeContainer}>
              <Image source={require('../../assets/images/icon/footstep.png')} style={{ width: 16, height: 16 }} resizeMode="contain" />
              {renderDropdown(
                formData.homeWalkTime || t('profile.walkTimePlaceholder'),
                formData.homeWalkTime,
                () => setIsHomeWalkTimePickerVisible(true)
              )}
            </View>
          </View>
        )}

        {/* School Station */}
        {renderFormRow(
          <TouchableOpacity style={styles.homeStationIconContainer} onPress={handleSchoolStationInfoPress}>
            <Image
              source={require('../../assets/images/icon/school.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/train.png')}
              style={styles.subIcon}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.stationRow}>
            {renderDropdown(
              getStationDisplayName(formData.schoolStation),
              formData.schoolStation,
              () => setIsSchoolStationPickerVisible(true)
            )}
            <View style={styles.walkTimeContainer}>
              <Image source={require('../../assets/images/icon/footstep.png')} style={{ width: 16, height: 16 }} resizeMode="contain" />
              {renderDropdown(
                formData.schoolWalkTime || t('profile.walkTimePlaceholder'),
                formData.schoolWalkTime,
                () => setIsSchoolWalkTimePickerVisible(true)
              )}
            </View>
          </View>
        )}

        {/* Postal Code */}
        {renderFormRow(
          <TouchableOpacity style={styles.postalIconContainer} onPress={handlePostalCodeInfoPress}>
            <View style={styles.postalCircle}>
              <Text style={styles.postalCircleText}>〒</Text>
            </View>
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.postalRow}>
            <TextInput
              style={styles.postalInput}
              value={formData.postalCode}
              onChangeText={(text) => updateFormData('postalCode', text)}
              placeholder="0000000"
              keyboardType="numeric"
            />
            <TouchableOpacity style={styles.autoFillButton} onPress={handleAutoFillAddress}>
              <Text style={styles.autoFillText}>{t('profile.autoFillAddress')}</Text>
              <Image
                source={require('../../assets/images/icon/text-analytics.png')}
                style={{ width: 16, height: 16 }}
                resizeMode="contain"
              />
            </TouchableOpacity>
          </View>
        )}

        {/* Prefecture */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handlePrefectureInfoPress}>
            <Image
              source={require('../../assets/images/icon/pin.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            t('profile.selectPrefecture'),
            formData.prefecture,
            () => setIsPrefecturePickerVisible(true)
          )
        )}

        <PrefecturePickerModal
          visible={isPrefecturePickerVisible}
          onClose={() => setIsPrefecturePickerVisible(false)}
          onSelect={handleSelectPrefecture}
          prefectures={prefectures}
        />

        {/* City */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleCityInfoPress}>
            <Image
              source={require('../../assets/images/icon/school.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            formData.city || t('profileEdit.selectPlease'),
            formData.city,
            () => setIsCityDropdownVisible(true)
          )
        )}

        {/* District */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleDistrictInfoPress}>
            <Image
              source={require('../../assets/images/icon/district.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            formData.district || t('profileEdit.selectPlease'),
            formData.district,
            () => setIsDistrictDropdownVisible(true)
          )
        )}

        {/* Building */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleBuildingInfoPress}>
            <Image
              source={require('../../assets/images/icon/apartments.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TextInput
            style={styles.textInput}
            value={formData.building}
            onChangeText={(text) => updateFormData('building', text)}
            placeholder={t('profile.building')}
          />
        )}

        {/* Phone */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handlePhoneInfoPress}>
            <Image
              source={require('../../assets/images/icon/phone.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TextInput
            style={styles.textInput}
            value={formData.phone}
            onChangeText={(text) => updateFormData('phone', text)}
            placeholder={t('profile.phone')}
            keyboardType="phone-pad"
          />
        )}

        {/* Email */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleEmailInfoPress}>
            <Image
              source={require('../../assets/images/icon/email.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TextInput
            style={styles.textInput}
            value={formData.email}
            onChangeText={(text) => updateFormData('email', text)}
            placeholder={t('profile.email')}
            keyboardType="email-address"
          />
        )}

        {/* Visa Type */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleVisaInfoPress}>
            <Image
              source={require('../../assets/images/icon/nomad-visa.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.visaRow}>
            <View style={styles.visaTypeDropdown}>
              {renderDropdown(
                formData.visaType || t('profileEdit.selectPlease'),
                formData.visaType,
                () => setIsVisaTypeDropdownVisible(true)
              )}
            </View>
            <TextInput
              style={styles.validPeriodInput}
              value={formData.validPeriod}
              onChangeText={(text) => updateFormData('validPeriod', text)}
              placeholder={t('profile.validPeriod')}
            />
          </View>
        )}

        {/* Qualification Date */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleQualificationInfoPress}>
            <Image
              source={require('../../assets/images/icon/1.png')}
              style={{ width: 32, height: 32 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.qualificationRow}>
            {renderDropdown(
              formData.qualificationDate || t('profileEdit.selectPlease'),
              formData.qualificationDate,
              () => setIsQualificationDateDropdownVisible(true)
            )}
            <TextInput
              style={styles.validPeriodInput}
              value={formData.qualificationDate}
              onChangeText={(text) => updateFormData('qualificationDate', text)}
              placeholder={t('profile.qualificationDate')}
            />
          </View>
        )}

        {/* Japanese Level */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleJapaneseLevelInfoPress}>
            <Image
              source={require('../../assets/images/icon/japan.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            formData.japaneseLevel || t('profileEdit.selectPlease'),
            formData.japaneseLevel,
            () => setIsJapaneseLevelDropdownVisible(true)
          )
        )}

        {/* Work Days */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleWorkDaysInfoPress}>
            <Image
              source={require('../../assets/images/icon/calendar.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.workDaysContainer}>
            {workDayOptions.map((day) => (
              <TouchableOpacity
                key={day.key}
                style={[
                  styles.workDayButton,
                  formData.workDays.includes(day.key) && styles.workDayButtonActive
                ]}
                onPress={() => toggleWorkDay(day.key)}
              >
                <Text style={styles.workDayKey}>{day.key}</Text>
                <Text style={styles.workDayLabel}>{day.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Work Time */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleWorkTimeInfoPress}>
            <Image
              source={require('../../assets/images/icon/cloc.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <View style={styles.workTimeRow}>
            {renderDropdown(
              formData.workTimeStart || t('profile.workTimeStart'),
              formData.workTimeStart,
              () => setIsWorkTimeStartDropdownVisible(true)
            )}
            <Text style={styles.workTimeSeparator}>〜</Text>
            {renderDropdown(
              formData.workTimeEnd || t('profile.workTimeEnd'),
              formData.workTimeEnd,
              () => setIsWorkTimeEndDropdownVisible(true)
            )}
          </View>
        )}

        {/* Work Type */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleWorkTypeInfoPress}>
            <Image
              source={require('../../assets/images/icon/star.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            formData.workType || t('profile.workType'),
            formData.workType,
            () => setIsWorkTypeDropdownVisible(true)
          )
        )}

        {/* Job Category */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleJobCategoryInfoPress}>
            <Image
              source={require('../../assets/images/icon/review.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          renderDropdown(
            formData.jobCategory || t('profile.jobCategory'),
            formData.jobCategory,
            () => setIsJobCategoryDropdownVisible(true)
          )
        )}

        {/* Experience */}
        {renderFormRow(
          <TouchableOpacity style={styles.nameIconContainer} onPress={handleExperienceInfoPress}>
            <Image
              source={require('../../assets/images/icon/work.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
            <Image
              source={require('../../assets/images/icon/about.png')}
              style={styles.aboutIconSmall}
              resizeMode="contain"
            />
          </TouchableOpacity>,
          <TextInput
            style={[styles.textInput, styles.multilineInput]}
            value={formData.experience}
            onChangeText={(text) => updateFormData('experience', text)}
            placeholder={t('profileEdit.experiencePlaceholder')}
            multiline
            numberOfLines={4}
            textAlignVertical="top"
            returnKeyType="done"
            blurOnSubmit={true}
          />
        )}

        {/* Action Buttons */}
        <View style={styles.buttonContainer}>
          <TouchableOpacity style={styles.confirmButton} onPress={handleConfirmDownload}>
            <Image
              source={require('../../assets/images/icon/text-analytics.png')}
              style={{ width: 20, height: 20 }}
              resizeMode="contain"
            />
            <Text style={styles.confirmButtonText}>{t('button.confirm')}</Text>
            <Text style={styles.confirmButtonSubtext}>&</Text>
            <Text style={styles.confirmButtonSubtext}>{t('button.download')}</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
            <View style={styles.saveIcon}>
              <Image
                source={require('../../assets/images/icon/down-arrow.png')}
                style={{ width: 16, height: 16 }}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.saveButtonText}>{t('button.save')}</Text>
          </TouchableOpacity>
        </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <AgePickerModal
        isVisible={isAgePickerVisible}
        onClose={() => setIsAgePickerVisible(false)}
        onSelectAge={(age) => updateFormData('age', age)}
      />

      <NationalityPickerModal
        isVisible={isNationalityPickerVisible}
        onClose={() => setIsNationalityPickerVisible(false)}
        onSelect={handleSelectCountry}
      />

      <StationPickerModal
        isVisible={isHomeStationPickerVisible}
        onClose={() => setIsHomeStationPickerVisible(false)}
        onSelect={handleSelectHomeStation}
      />

      <StationPickerModal
        isVisible={isSchoolStationPickerVisible}
        onClose={() => setIsSchoolStationPickerVisible(false)}
        onSelect={handleSelectSchoolStation}
      />

      <WalkTimePickerModal
        isVisible={isHomeWalkTimePickerVisible}
        onClose={() => setIsHomeWalkTimePickerVisible(false)}
        onSelect={(time) => updateFormData('homeWalkTime', time)}
      />

      <WalkTimePickerModal
        isVisible={isSchoolWalkTimePickerVisible}
        onClose={() => setIsSchoolWalkTimePickerVisible(false)}
        onSelect={(time) => updateFormData('schoolWalkTime', time)}
      />

      <DropdownModal
        visible={isCityDropdownVisible}
        onClose={() => setIsCityDropdownVisible(false)}
        title={t('modal.selectCity')}
        options={japaneseCities}
        selectedValue={formData.city}
        onSelect={(city) => {
          updateFormData('city', city);
          setIsCityDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isDistrictDropdownVisible}
        onClose={() => setIsDistrictDropdownVisible(false)}
        title={t('profile.selectDistrict')}
        options={districtOptions}
        selectedValue={formData.district}
        onSelect={(district) => {
          updateFormData('district', district);
          setIsDistrictDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isVisaTypeDropdownVisible}
        onClose={() => setIsVisaTypeDropdownVisible(false)}
        title={t('modal.selectVisaType')}
        options={japaneseVisaTypes}
        selectedValue={formData.visaType}
        onSelect={(visaType) => {
          updateFormData('visaType', visaType);
          setIsVisaTypeDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isQualificationDateDropdownVisible}
        onClose={() => setIsQualificationDateDropdownVisible(false)}
        title={t('modal.selectQualificationDate')}
        options={qualificationDates}
        selectedValue={formData.qualificationDate}
        onSelect={(date) => {
          updateFormData('qualificationDate', date);
          setIsQualificationDateDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isJapaneseLevelDropdownVisible}
        onClose={() => setIsJapaneseLevelDropdownVisible(false)}
        title={t('modal.selectJapaneseLevel')}
        options={japaneseLevels}
        selectedValue={formData.japaneseLevel}
        onSelect={(level) => {
          updateFormData('japaneseLevel', level);
          setIsJapaneseLevelDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isWorkTimeStartDropdownVisible}
        onClose={() => setIsWorkTimeStartDropdownVisible(false)}
        title={t('modal.selectStartTime')}
        options={workTimeOptions}
        selectedValue={formData.workTimeStart}
        onSelect={(time) => {
          updateFormData('workTimeStart', time);
          setIsWorkTimeStartDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isWorkTimeEndDropdownVisible}
        onClose={() => setIsWorkTimeEndDropdownVisible(false)}
        title={t('modal.selectEndTime')}
        options={workTimeOptions}
        selectedValue={formData.workTimeEnd}
        onSelect={(time) => {
          updateFormData('workTimeEnd', time);
          setIsWorkTimeEndDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isWorkTypeDropdownVisible}
        onClose={() => setIsWorkTypeDropdownVisible(false)}
        title={t('modal.selectWorkType')}
        options={workTypes}
        selectedValue={formData.workType}
        onSelect={(type) => {
          updateFormData('workType', type);
          setIsWorkTypeDropdownVisible(false);
        }}
      />

      <DropdownModal
        visible={isJobCategoryDropdownVisible}
        onClose={() => setIsJobCategoryDropdownVisible(false)}
        title={t('modal.selectJobCategory')}
        options={jobCategories}
        selectedValue={formData.jobCategory}
        onSelect={(category) => {
          updateFormData('jobCategory', category);
          setIsJobCategoryDropdownVisible(false);
        }}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 24,
    paddingTop: 32,
    backgroundColor: '#fff',
    borderBottomWidth: 2,
    borderBottomColor: '#d0d0d0',
    marginBottom: 8,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  warningIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'transparent',
    alignItems: 'center',
    marginRight: 8,
  },
  warningImage: {
    width: 24,
    height: 24,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  keyboardAvoidingView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
    paddingHorizontal: 16,
  },
  scrollViewContent: {
    paddingBottom: 100,
  },
  profileSection: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 16,
    gap: 12,
  },
  profileImageContainer: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#e0e0e0',
    justifyContent: 'center',
    alignItems: 'center',
    overflow: 'hidden',
  },
  profileImage: {
    width: '100%',
    height: '100%',
  },
  profileButtons: {
    flexDirection: 'row',
    gap: 8,
  },
  profileButton: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#d0925d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  profileButtonSecondary: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#ff6b35',
    justifyContent: 'center',
    alignItems: 'center',
  },
  formRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ece1cc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nameIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ece1cc',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  aboutIconSmall: {
    width: 12,
    height: 12,
    position: 'absolute',
    top: 2,
    right: 2,
  },
  inputContainer: {
    flex: 1,
  },
  textInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
  },
  multilineInput: {
    minHeight: 100,
    textAlignVertical: 'top',
    paddingTop: 12,
    paddingBottom: 12,
  },
  dropdown: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  dropdownText: {
    fontSize: 16,
    color: '#333',
  },
  placeholderText: {
    color: '#999',
  },
  ageIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffd700',
    justifyContent: 'center',
    alignItems: 'center',
  },
  ageText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333',
  },
  nationalityRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  flagContainer: {
    width: 32,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  flag: {
    fontSize: 20,
  },
  genderIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ffd700',
    justifyContent: 'center',
    alignItems: 'center',
  },
  genderImage: {
    width: 24,
    height: 24,
  },
  genderSymbol: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#666',
  },
  genderContainer: {
    flexDirection: 'row',
    gap: 8,
  },
  genderButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  genderButtonActive: {
    backgroundColor: '#D1FAE5',
    borderColor: '#10B981',
  },
  otherButton: {
    width: 80,
    flexDirection: 'row',
    paddingHorizontal: 8,
  },
  otherText: {
    fontSize: 12,
    color: '#333',
    flex: 1,
    textAlign: 'center',
  },
  stationRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  walkTimeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    minWidth: 80,
  },
  postalCircle: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: 'red',
    justifyContent: 'center',
    alignItems: 'center',
  },
  postalCircleText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  postalRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  postalInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    flex: 1,
  },
  autoFillButton: {
    backgroundColor: '#d0925d',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  autoFillText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: '600',
  },
  visaRow: {
    flexDirection: 'row',
    gap: 8,
    flex: 1,
  },
  visaTypeDropdown: {
    flex: 2,
  },
  validPeriodInput: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 12,
    fontSize: 16,
    flex: 1,
  },
  qualificationRow: {
    flexDirection: 'row',
    gap: 8,
  },
  workDaysContainer: {
    flexDirection: 'row',
    gap: 4,
    flexWrap: 'wrap',
  },
  workDayButton: {
    backgroundColor: '#f0f0f0',
    borderRadius: 20,
    paddingHorizontal: 8,
    paddingVertical: 6,
    alignItems: 'center',
    minWidth: 50,
  },
  workDayButtonActive: {
    backgroundColor: '#4285f4',
  },
  workDayKey: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#333',
  },
  workDayLabel: {
    fontSize: 8,
    color: '#666',
  },
  workTimeRow: {
    flexDirection: 'row',
    gap: 8,
    alignItems: 'center',
  },
  workTimeSeparator: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: 12,
    paddingVertical: 24,
    paddingBottom: 40,
  },
  confirmButton: {
    flex: 1,
    backgroundColor: '#999',
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 4,
  },
  confirmButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  confirmButtonSubtext: {
    color: '#fff',
    fontSize: 14,
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#d0925d',
    borderRadius: 8,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  saveIcon: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  saveIconText: {
    color: '#4caf50',
    fontSize: 16,
    fontWeight: 'bold',
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  homeStationIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ece1cc',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  postalIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#ece1cc',
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  subIcon: {
    position: 'absolute',
    bottom: -4,
    right: -4,
    width: 18,
    height: 18,
    borderRadius: 9,
    padding: 1,
  },
});
