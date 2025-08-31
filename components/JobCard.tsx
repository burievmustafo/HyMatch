import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Modal, PanResponder, Dimensions, TouchableOpacity } from 'react-native';
import Animated, { useSharedValue, useAnimatedStyle, withSpring, withTiming, runOnJS } from 'react-native-reanimated';
import { Job } from '@/types/Job';
import { WorkDayBadge } from './WorkDayBadge';
import { Icon, IconSets } from './IconSet';
import { colors } from '@/types/colors';
import { useSwipeController } from '@/contexts/SwipeControllerContext';
import { useLanguage } from '@/contexts/LanguageContext';

interface JobCardProps {
  job: Job;
  onDetailPress?: (job: Job, type: DetailType) => void;
}

type DetailType = 'salary' | 'japanese' | 'commute' | 'location' | 'workDays' | 'workHours' | 'highlights' | 'jobContent';

export function JobCard({ job, onDetailPress }: JobCardProps) {
  const { t } = useLanguage();
  const [showJobTypesModal, setShowJobTypesModal] = useState(false);
  const [showJobContentModal, setShowJobContentModal] = useState(false);
  const [showSalaryModal, setShowSalaryModal] = useState(false);
  const [showJapaneseModal, setShowJapaneseModal] = useState(false);
  const [showCommuteModal, setShowCommuteModal] = useState(false);
  const [showTransportModal, setShowTransportModal] = useState(false);
  const [showWorkHoursModal, setShowWorkHoursModal] = useState(false);
  const [showBenefitsModal, setShowBenefitsModal] = useState(false);
  
  const handleDetailPress = (type: DetailType) => {
    if (onDetailPress) {
      onDetailPress(job, type);
    }
  };

  const handleHeaderPress = () => {
    if (onDetailPress) {
      onDetailPress(job, 'jobContent');
    }
  };

  // Import SwipeController context
  const { updateProgressX } = useSwipeController();

  // Pan responder for swipe detection
  const panResponder = PanResponder.create({
    onMoveShouldSetPanResponder: (evt, gestureState) => {
      return Math.abs(gestureState.dx) > 10;
    },
    onPanResponderMove: (evt, gestureState) => {
      const { dx } = gestureState;
      // Update progress for footer animations
      updateProgressX(dx);
    },
    onPanResponderRelease: () => {
      // Reset progress
      updateProgressX(0);
    },
  });

  const jobTypes = [
    { id: 'cooking', name: t('jobTypes.cooking'), icon: '🍳' },
    { id: 'customer-service', name: t('jobTypes.customerService'), icon: '👔' },
    { id: 'sales', name: t('jobTypes.sales'), icon: '🛒' },
    { id: 'cleaning', name: t('jobTypes.cleaning'), icon: '🧹' },
    { id: 'factory', name: t('jobTypes.factory'), icon: '🏭' },
    { id: 'warehouse', name: t('jobTypes.warehouse'), icon: '📦' },
    { id: 'light-work', name: t('jobTypes.lightWork'), icon: '👷' },
    { id: 'delivery', name: t('jobTypes.delivery'), icon: '📮' },
    { id: 'construction', name: t('jobTypes.construction'), icon: '🔨' },
    { id: 'medical', name: t('jobTypes.medical'), icon: '🏥' },
    { id: 'education', name: t('jobTypes.education'), icon: '📚' },
    { id: 'interpreter', name: t('jobTypes.interpreter'), icon: '💬' },
    { id: 'office', name: t('jobTypes.office'), icon: '💼' },
    { id: 'creative', name: t('jobTypes.creative'), icon: '🎨' },
    { id: 'hotel', name: t('jobTypes.hotel'), icon: '🏨' },
    { id: 'driver', name: t('jobTypes.driver'), icon: '🚗' },
  ];

  const typeJaMap: Record<string, string> = {
    warehouse: t('jobTypes.warehouse'),
    cooking: t('jobTypes.cooking'),
    delivery: t('jobTypes.delivery'),
    office: t('jobTypes.office'),
    retail: t('jobTypes.retail'),
    cleaning: t('jobTypes.cleaning'),
    construction: t('jobTypes.construction'),
    restaurant: t('jobTypes.restaurant'),
  };

  const translateTitleToJa = (titleEn: string, typeJa: string): string => {
    let title = titleEn;
    // Replace bracketed type to Japanese if present
    title = title.replace(/【[^】]+】/, `【${typeJa}】`);
    // Common title translations
    title = title.replace(/Light Packaging Work/i, t('jobTitles.lightPackagingWork') || 'Light Packaging Work');
    title = title.replace(/Kitchen Assistant/i, t('jobTitles.kitchenAssistant') || 'Kitchen Assistant');
    title = title.replace(/Food Delivery Rider/i, t('jobTitles.foodDeliveryRider') || 'Food Delivery Rider');
    title = title.replace(/Data Entry Specialist/i, t('jobTitles.dataEntrySpecialist') || 'Data Entry Specialist');
    title = title.replace(/Electronics Store Assistant/i, t('jobTitles.electronicsStoreAssistant') || 'Electronics Store Assistant');
    title = title.replace(/Hotel Housekeeping/i, t('jobTitles.hotelHousekeeping') || 'Hotel Housekeeping');
    title = title.replace(/Site Helper/i, t('jobTitles.siteHelper') || 'Site Helper');
    title = title.replace(/Server & Cashier/i, t('jobTitles.serverCashier') || 'Server & Cashier');
    title = title.replace(/Inventory Management/i, t('jobTitles.inventoryManagement') || 'Inventory Management');
    title = title.replace(/Package Courier/i, t('jobTitles.packageCourier') || 'Package Courier');
    title = title.replace(/Bakery Assistant/i, t('jobTitles.bakeryAssistant') || 'Bakery Assistant');
    title = title.replace(/Reception Desk/i, t('jobTitles.receptionDesk') || 'Reception Desk');
    title = title.replace(/Convenience Store Clerk/i, t('jobTitles.convenienceStoreClerk') || 'Convenience Store Clerk');
    title = title.replace(/Office Building Maintenance/i, t('jobTitles.officeBuildingMaintenance') || 'Office Building Maintenance');
    title = title.replace(/Interior Finishing/i, t('jobTitles.interiorFinishing') || 'Interior Finishing');
    title = title.replace(/Sushi Kitchen Helper/i, t('jobTitles.sushiKitchenHelper') || 'Sushi Kitchen Helper');
    title = title.replace(/E-commerce Fulfillment/i, t('jobTitles.ecommerceFulfillment') || 'E-commerce Fulfillment');
    title = title.replace(/Grocery Delivery Driver/i, t('jobTitles.groceryDeliveryDriver') || 'Grocery Delivery Driver');
    title = title.replace(/Ramen Shop Cook/i, t('jobTitles.ramenShopCook') || 'Ramen Shop Cook');
    title = title.replace(/Customer Support/i, t('jobTitles.customerSupport') || 'Customer Support');
    return title;
  };

  const jaType = typeJaMap[job.type] || job.type;
  const jaTitle = translateTitleToJa(job.title, jaType);
  const jlptLevels = [t('filter.jpLevel.N1'), t('filter.jpLevel.N2'), t('filter.jpLevel.N3'), t('filter.jpLevel.N4'), t('filter.jpLevel.N5')];
  const jlptIndex = Math.max(0, jlptLevels.indexOf(job.japaneseLevel));

  const toJapaneseCommute = (text: string): string => {
    // Convert patterns like "25 minutes" -> "25 分"
    return text
      .replace(/\bminutes\b/gi, t('units.minutes'))
      .replace(/\bminute\b/gi, t('units.minute'))
      .replace(/\s+/g, ' ')
      .trim();
  };

  return (
    <View style={styles.card} {...panResponder.panHandlers}>
      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        {/* Header - Separate clickable elements */}
        <View style={styles.header}>
          {/* Shop Icon + Job Title */}
          <View style={styles.jobTypeContainer}>
            <View style={styles.shopIconCircle}>
              <Image
                source={require('../assets/images/icon/shop.png')}
                style={{ width: 24, height: 24 }}
                resizeMode="contain"
              />
            </View>
            <Text style={styles.titleInline} numberOfLines={1}>
              {jaTitle}
            </Text>
          </View>
          
          {/* Line above job type and suitcase icons */}
          <View style={styles.iconSeparatorLine} />
          
                     {/* Job Type Icon + Job Type */}
           <View style={styles.typeRow}>
             <TouchableOpacity 
               style={styles.typeIconCircle}
               onPress={() => setShowJobContentModal(true)}
             >
               <Image
                 source={require('../assets/images/icon/task.png')}
                 style={{ width: 24, height: 24 }}
                 resizeMode="contain"
               />
               {/* About icon in top-right corner of Job Type Icon */}
               <View style={styles.aboutIconOnType}>
                 <Image
                   source={require('../assets/images/icon/about.png')}
                   style={{ width: 14, height: 14 }}
                   resizeMode="contain"
                 />
               </View>
             </TouchableOpacity>
             <Text style={styles.jobTypeInline} numberOfLines={1}>{jaType}</Text>
           </View>
          
                     {/* Suitcase Icon */}
           <TouchableOpacity 
             style={styles.typeIconCircleRight}
             onPress={() => setShowJobTypesModal(true)}
           >
             <Image
               source={require('../assets/images/icon/suitcase.png')}
               style={{ width: 24, height: 24 }}
               resizeMode="contain"
             />
             <View style={styles.aboutIconOnType}>
               <Image
                 source={require('../assets/images/icon/about.png')}
                 style={{ width: 14, height: 14 }}
                 resizeMode="contain"
               />
             </View>
           </TouchableOpacity>
        </View>

        {/* Job details with icons */}
        <View style={[styles.detailsContainer, { marginTop: 8 }] }>
          {/* Separate Salary and Language sections */}
          <View style={styles.pillRow}>
                         {/* Yen Icon + Salary Range */}
             <View style={styles.inlineRow}>
               <TouchableOpacity 
                 style={styles.shopIconCircle}
                 onPress={() => setShowSalaryModal(true)}
               >
                 <Image source={require('../assets/images/icon/yen.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
                 <View style={styles.aboutIconOnType}>
                   <Image
                     source={require('../assets/images/icon/about.png')}
                     style={{ width: 14, height: 14 }}
                     resizeMode="contain"
                   />
                 </View>
               </TouchableOpacity>
               <Text style={[styles.inlineStrongText, styles.salaryText]}>{job.salary}</Text>
             </View>
            
                         {/* Chat Icon */}
             <TouchableOpacity 
               style={[styles.shopIconCircle, { marginLeft: -10 }]}
               onPress={() => setShowJapaneseModal(true)}
             >
               <Image source={require('../assets/images/icon/chat.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
               <View style={styles.aboutIconOnType}>
                 <Image
                   source={require('../assets/images/icon/about.png')}
                   style={{ width: 14, height: 14 }}
                   resizeMode="contain"
                 />
               </View>
             </TouchableOpacity>
            
            {/* Japanese Level + Level Dots - stacked vertically */}
            <View style={styles.levelContainer}>
              <Text style={styles.levelLabel}>{job.japaneseLevel}</Text>
              <View style={styles.levelDots}>
                {jlptLevels.map((lvl, idx) => (
                  <View key={lvl} style={[styles.levelDot, idx === jlptIndex && styles.levelDotActive]} />
                ))}
              </View>
            </View>
          </View>



          {/* Separate Commute and Location sections */}
          <View style={styles.boxRow}>
                         {/* House Icon + Footstep Overlay + Commute Time */}
             <View style={styles.inputBox}>
               <TouchableOpacity 
                 style={[styles.shopIconCircle, styles.iconCircleOverlay, { marginLeft: -24 }]}
                 onPress={() => setShowCommuteModal(true)}
               > 
                 <Image source={require('../assets/images/icon/house.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
                 <View style={[styles.overlaySmall, { right: -4, bottom: -4 }]}> 
                   <Image source={require('../assets/images/icon/footstep.png')} style={{ width: 14, height: 14 }} resizeMode="contain" />
                 </View>
                 <View style={styles.aboutIconOnType}>
                   <Image
                     source={require('../assets/images/icon/about.png')}
                     style={{ width: 14, height: 14 }}
                     resizeMode="contain"
                   />
                 </View>
               </TouchableOpacity>
               <Text style={[styles.inlineStrongText, { marginLeft: 10 }]}>{`${t('jobDetails.commute')} ${toJapaneseCommute(job.commuteTime)}`}</Text>
             </View>

                         {/* Train Icon */}
             <TouchableOpacity 
               style={[styles.shopIconCircle, { marginLeft: -10 }]}
               onPress={() => setShowTransportModal(true)}
             >
               <Image source={require('../assets/images/icon/train.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
               <View style={styles.aboutIconOnType}>
                 <Image
                   source={require('../assets/images/icon/about.png')}
                   style={{ width: 14, height: 14 }}
                   resizeMode="contain"
                 />
               </View>
             </TouchableOpacity>
            
            {/* Location Badge + Station Name */}
            <View style={styles.locationContainer}>
              <View style={styles.locationCircle}>
                <Text style={styles.locationCircleText}>JA 18</Text>
              </View>
              <Text style={styles.locationSubText}>戸田公園</Text>
            </View>
          </View>

          {/* Work Days Section - Separate clickable elements */}
          <View style={styles.workDaysContainer}>
            {/* Top row: Weekend icon + badges */}
            <View style={styles.workDaysTopRow}>
                             {/* Weekend Icon */}
               <TouchableOpacity 
                 style={[styles.shopIconCircle, { marginLeft: -10 }]}
                 onPress={() => setShowWorkHoursModal(true)}
               >
                 <Image source={require('../assets/images/icon/weekend.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
                 <View style={styles.aboutIconOnType}>
                   <Image
                     source={require('../assets/images/icon/about.png')}
                     style={{ width: 14, height: 14 }}
                     resizeMode="contain"
                   />
                 </View>
               </TouchableOpacity>
              
              {/* Day Badges */}
              <View style={styles.workDaysBadgesContainer}>
                {job.workDays.map((day, index) => (
                  <WorkDayBadge key={index} day={day} size="small" />
                ))}
              </View>
            </View>
            
            {/* Bottom row: Clock icon + time - centered and smaller */}
            <View style={styles.clockRowCentered}>
              {/* Clock Icon - smaller */}
              <View style={styles.clockIconSmall}>
                <Image source={require('../assets/images/icon/clock.png')} style={{ width: 18, height: 18 }} resizeMode="contain" />
              </View>
              
              {/* Work Hours - smaller text */}
              <View>
                <Text style={styles.workHoursSmall}>05:00 ～ 08:00</Text>
              </View>
            </View>
          </View>

          

          {/* Benefits Section - Separate clickable elements */}
          {job.highlights && job.highlights.length > 0 && (
            <View style={styles.inlineRow}>
                             {/* Star Icon */}
               <TouchableOpacity 
                 style={[styles.shopIconCircle, { marginLeft: -10 }]}
                 onPress={() => setShowBenefitsModal(true)}
               >
                 <Image source={require('../assets/images/icon/star.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
                 <View style={styles.aboutIconOnType}>
                   <Image
                     source={require('../assets/images/icon/about.png')}
                     style={{ width: 14, height: 14 }}
                     resizeMode="contain"
                   />
                 </View>
               </TouchableOpacity>
              
              {/* Benefits Label */}
              <View>
                <Text style={styles.inlineStrongText}>{t('modal.highlights.title') || '特典'}</Text>
              </View>
              
              {/* Leaf Icon */}
              <View style={[styles.shopIconCircle, { marginLeft: 8 }]}>
                <Image source={require('../assets/images/icon/leaf.png')} style={{ width: 24, height: 24 }} resizeMode="contain" />
              </View>
            </View>
          )}
                </View>
      </ScrollView>

      {/* Job Types Modal */}
      <Modal
        visible={showJobTypesModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowJobTypesModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
                         <View style={styles.modalHeader}>
               <Text style={styles.modalTitle}>{t('modal.jobTypes.title')}</Text>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowJobTypesModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
             </View>
            
            <ScrollView style={styles.jobTypesList} showsVerticalScrollIndicator={false}>
              {jobTypes.map((jobType) => (
                <View
                  key={jobType.id}
                  style={styles.jobTypeItem}
                >
                  <Text style={styles.jobTypeIcon}>{jobType.icon}</Text>
                  <Text style={styles.jobTypeName}>{jobType.name}</Text>
                </View>
              ))}
            </ScrollView>
          </View>
        </View>
      </Modal>

      {/* Job Content Modal */}
      <Modal
        visible={showJobContentModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowJobContentModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/task.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.jobContent.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowJobContentModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.jobContent.description')}
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Salary Modal */}
      <Modal
        visible={showSalaryModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowSalaryModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/yen.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.salary.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowSalaryModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.salary.monthly')}: {job.salary}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.salary.paymentMethod')}: {t('modal.salary.bankTransfer')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.salary.paymentDate')}: {t('modal.salary.monthly25')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.salary.overtimePay')}: {t('modal.salary.overtimeRate')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.salary.transportAllowance')}: {t('modal.salary.transportMax')}
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Japanese Level Modal */}
      <Modal
        visible={showJapaneseModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowJapaneseModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/chat.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.japanese.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowJapaneseModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.japanese.description')}
              </Text>
            </View>
          </View>
        </View>
      </Modal>

      {/* Commute Modal */}
      <Modal
        visible={showCommuteModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCommuteModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <View style={styles.commuteIconContainer}>
                    <Image source={require('../assets/images/icon/house.png')} style={{ width: 16, height: 16 }} resizeMode="contain" />
                    <Image source={require('../assets/images/icon/footstep.png')} style={styles.footstepOverlay} resizeMode="contain" />
                  </View>
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.commute.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowCommuteModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.commute.description')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.commute.optionsDescription')}
              </Text>
              <View style={styles.commuteOptions}>
                <View style={styles.commuteOption}>
                  <Text style={styles.commuteOptionIcon}>🚌</Text>
                  <Text style={styles.commuteOptionText}>{t('modal.commute.shuttleBus')}</Text>
                </View>
                <View style={styles.commuteOption}>
                  <Text style={styles.commuteOptionIcon}>🚲</Text>
                  <Text style={styles.commuteOptionText}>{t('modal.commute.bikePark')}</Text>
                </View>
                <View style={styles.commuteOption}>
                  <Text style={styles.commuteOptionIcon}>🚏</Text>
                  <Text style={styles.commuteOptionText}>{t('modal.commute.busNearby')}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Transport Modal */}
      <Modal
        visible={showTransportModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowTransportModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/train.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.location.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowTransportModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.location.nearestStation')}: {t('modal.location.todaParkStation')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.location.walkTime')}: {t('modal.location.about8min')}
              </Text>
              <Text style={styles.jobContentText}>
                {t('modal.location.bus')}: {t('modal.location.todaParkEast5min')}
              </Text>
              <View style={styles.transportOptions}>
                <View style={styles.transportOption}>
                  <Text style={styles.transportOptionIcon}>🚇</Text>
                  <Text style={styles.transportOptionText}>{t('modal.location.jrSaikyoLine')}</Text>
                </View>
                <View style={styles.transportOption}>
                  <Text style={styles.transportOptionIcon}>🚌</Text>
                  <Text style={styles.transportOptionText}>{t('modal.location.todaCommunityBus')}</Text>
                </View>
                <View style={styles.transportOption}>
                  <Text style={styles.transportOptionIcon}>🚗</Text>
                  <Text style={styles.transportOptionText}>{t('modal.location.parkingAvailable')}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Work Hours Modal */}
      <Modal
        visible={showWorkHoursModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowWorkHoursModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/weekend.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.workHours.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowWorkHoursModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              {/* Work Hours ① */}
              <View style={styles.workHoursSection}>
                <Text style={styles.workHoursSectionTitle}>{t('modal.workHours.shift1')}</Text>
                <View style={styles.workHoursDaysRow}>
                  <Image source={require('../assets/images/icon/weekend.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <View style={styles.workHoursBadgesRow}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <View key={index} style={[styles.badge, day === 'Sun' ? styles.inactiveBadge : null]}>
                        <Text style={[styles.inactiveEnglishText, day !== 'Sun' && { color: '#ffffff' }]}>{day}</Text>
                        <Text style={[styles.inactiveJapaneseText, day !== 'Sun' && { color: '#ffffff' }]}>
                          {day === 'Mon' ? '月' : day === 'Tue' ? '火' : day === 'Wed' ? '水' : day === 'Thu' ? '木' : day === 'Fri' ? '金' : day === 'Sat' ? '土' : '日'}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={styles.workHoursTimeRow}>
                  <Image source={require('../assets/images/icon/clock.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <Text style={styles.workHoursTimeText}>{t('modal.workHours.time1')}</Text>
                </View>
              </View>

              {/* Work Hours ② */}
              <View style={styles.workHoursSection}>
                <Text style={styles.workHoursSectionTitle}>{t('modal.workHours.shift2')}</Text>
                <View style={styles.workHoursDaysRow}>
                  <Image source={require('../assets/images/icon/weekend.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <View style={styles.workHoursBadgesRow}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <View key={index} style={[styles.badge, styles.inactiveBadge]}>
                        <Text style={styles.inactiveEnglishText}>{day}</Text>
                        <Text style={styles.inactiveJapaneseText}>
                          {day === 'Mon' ? '月' : day === 'Tue' ? '火' : day === 'Wed' ? '水' : day === 'Thu' ? '木' : day === 'Fri' ? '金' : day === 'Sat' ? '土' : '日'}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={styles.workHoursTimeRow}>
                  <Image source={require('../assets/images/icon/clock.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <Text style={styles.workHoursTimeText}>{t('modal.workHours.notSet')}</Text>
                </View>
              </View>

              {/* Work Hours ③ */}
              <View style={styles.workHoursSection}>
                <Text style={styles.workHoursSectionTitle}>{t('modal.workHours.shift3')}</Text>
                <View style={styles.workHoursDaysRow}>
                  <Image source={require('../assets/images/icon/weekend.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <View style={styles.workHoursBadgesRow}>
                    {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                      <View key={index} style={[styles.badge, styles.inactiveBadge]}>
                        <Text style={styles.inactiveEnglishText}>{day}</Text>
                        <Text style={styles.inactiveJapaneseText}>
                          {day === 'Mon' ? '月' : day === 'Tue' ? '火' : day === 'Wed' ? '水' : day === 'Thu' ? '木' : day === 'Fri' ? '金' : day === 'Sat' ? '土' : '日'}
                        </Text>
                      </View>
                    ))}
                  </View>
                </View>
                <View style={styles.workHoursTimeRow}>
                  <Image source={require('../assets/images/icon/clock.png')} style={{ width: 14, height: 14, marginRight: 6 }} resizeMode="contain" />
                  <Text style={styles.workHoursTimeText}>{t('modal.workHours.notSet')}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>

      {/* Benefits Modal */}
      <Modal
        visible={showBenefitsModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowBenefitsModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <View style={styles.modalHeaderLeft}>
                <View style={styles.modalHeaderIcon}>
                  <Image
                    source={require('../assets/images/icon/star.png')}
                    style={{ width: 20, height: 20 }}
                    resizeMode="contain"
                  />
                </View>
                                 <Text style={styles.modalTitle}>{t('modal.highlights.title')}</Text>
               </View>
               <TouchableOpacity 
                 style={styles.closeButton}
                 onPress={() => setShowBenefitsModal(false)}
               >
                 <Text style={styles.closeButtonText}>✕</Text>
               </TouchableOpacity>
            </View>
            
            <View style={styles.jobContentBody}>
              <Text style={styles.jobContentText}>
                {t('modal.highlights.description')}
              </Text>
              <View style={styles.benefitsOptions}>
                <View style={styles.benefitOption}>
                  <View style={styles.benefitIconContainer}>
                    <Image source={require('../assets/images/icon/leaf.png')} style={{ width: 20, height: 20 }} resizeMode="contain" />
                  </View>
                  <Text style={styles.benefitOptionText}>{t('modal.highlights.noExperience')}</Text>
                </View>
              </View>
            </View>
          </View>
        </View>
      </Modal>
      </View>
    );
  }

const styles = StyleSheet.create({
  card: {
    flex: 1,
    backgroundColor: colors.card,
    borderRadius: 16,
    shadowColor: colors.shadow,
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 8,
    borderWidth: 1,
    borderColor: colors.border,
  },
  content: {
    flex: 1,
    padding: 20,
  },
  header: {
    alignItems: 'flex-start',
    marginBottom: 24,
    minHeight: 96,
    width: '100%',
  },
  jobTypeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    position: 'absolute',
    top: 8,
    left: -10,
  },
  iconCircle: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconPlain: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shopIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconCircleOverlay: {
    position: 'relative',
  },
  iconOverlayWrap: {
    position: 'relative',
  },
  overlaySmall: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 0,
  },
  titleIconCircle: {
    position: 'absolute',
    left: 8,
    top: 48,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeRow: {
    position: 'absolute',
    left: -10,
    top: 64,
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '80%',
  },
  typeIconCircleRight: {
    position: 'absolute',
    right: 8,
    top: 64,
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  typeIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  jobTypeInline: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    marginLeft: 10,
    textTransform: 'lowercase',
    flexShrink: 1,
  },
  jobType: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: colors.text,
    marginLeft: 10,
    textTransform: 'capitalize',
  },
  titleInline: {
    fontSize: 16,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    marginLeft: 10,
    flexShrink: 1,
  },
  title: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: colors.text,
    textAlign: 'center',
    lineHeight: 24,
  },
  detailsContainer: {
    gap: 8,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 12,
  },
  pillRow: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    marginLeft: -10,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  pillCell: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#efe9e1',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
  },
  inlineRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workHoursRow: {
    alignSelf: 'center',
  },
  workHoursText: {
    fontSize: 12,
  },
  inlineStrongText: {
    marginLeft: 10,
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: colors.text,
  },
  salaryText: {
    fontSize: 14,
  },
  levelDots: {
    flexDirection: 'row',
    marginTop: 4,
    gap: 6,
    alignItems: 'center',
  },
  levelWrap: {
    marginLeft: 10,
    alignItems: 'center',
  },
  levelLabel: {
    fontFamily: 'Inter-Black',
    fontSize: 16,
    color: colors.text,
    marginBottom: 2,
  },
  levelDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#d1d5db',
  },
  levelDotActive: {
    backgroundColor: '#22c55e',
  },
  circleBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#f3e8d7',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  pillText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: colors.text,
  },
  pillTextBold: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    color: '#111827',
  },
  softRow: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#efe9e1',
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  circleBadgeAlt: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#eadfce',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },
  softRowLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: '#6b7280',
    marginRight: 8,
  },
  softRowValue: {
    fontFamily: 'Inter-Black',
    fontSize: 16,
    color: '#111827',
  },
  boxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  inputBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#ffffff',
    paddingHorizontal: 12,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 0,
  },
  inputText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 14,
    color: '#374151',
    marginLeft: 8,
    flexShrink: 1,
  },
  
  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.5)',
    marginBottom: 4,
    borderWidth: 1,
    borderColor: 'rgba(199, 158, 107, 0.2)',
  },
  iconContainer: {
    width: 24,
    height: 24,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 8,
  },
  iconCircleSmall: {
    backgroundColor: '#faf0e6',
    borderRadius: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontFamily: 'Inter-Medium',
    color: colors.text,
    minWidth: 60,
    marginRight: 8,
  },
  detailValue: {
    fontSize: 14,
    fontFamily: 'Inter-SemiBold',
    color: '#C79E6B',
    flex: 1,
  },
  infoIcon: {
    marginLeft: 8,
  },
  headerInfoIcon: {
    position: 'absolute',
    top: 8,
    right: 8,
  },
  workDaysContainer: {
    flexDirection: 'column',
    gap: 4,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  workDaysTitleRow: {
    marginBottom: 4,
  },
  workDaysTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    width: '100%',
  },
  workDaysLeftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0,
  },
  workDaysBadgesContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    marginLeft: 24,
    flexWrap: 'wrap',
    overflow: 'hidden',
  },
  workHoursBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    marginLeft: -20,
  },
  highlightsContainer: {
    flex: 1,
  },
  highlightText: {
    fontSize: 14,
    fontFamily: 'Inter-Regular',
    color: colors.textSecondary,
    marginBottom: 4,
  },
  locationContainer: {
    alignItems: 'center',
    marginLeft: 20,
  },
  locationCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    borderWidth: 2,
    borderColor: '#10B981',
    backgroundColor: 'transparent',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  locationCircleText: {
    fontSize: 10,
    fontFamily: 'Inter-Bold',
    color: '#10B981',
  },
  locationSubText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: colors.text,
    textAlign: 'center',
  },
  clockRowCentered: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  clockIconSmall: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 6,
  },
  workHoursSmall: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: colors.text,
  },
  workDaysTitle: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: '#3B82F6',
    marginBottom: 8,
  },
  levelContainer: {
    alignItems: 'center',
    marginLeft: 8,
  },
  aboutIconOnType: {
    position: 'absolute',
    top: -2,
    right: -2,
    width: 18,
    height: 18,
    borderRadius: 9,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  // Modal styles
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#ffffff',
    borderRadius: 16,
    width: '85%',
    maxHeight: '70%',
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
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  modalTitle: {
    fontSize: 18,
    fontFamily: 'Inter-Bold',
    color: '#111827',
  },
  closeButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: 'bold',
  },
  jobTypesList: {
    paddingHorizontal: 20,
    paddingVertical: 16,
  },
  jobTypeItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 16,
    borderRadius: 8,
    marginBottom: 4,
    backgroundColor: '#f9fafb',
  },
  jobTypeIcon: {
    fontSize: 24,
    marginRight: 16,
    width: 32,
    textAlign: 'center',
  },
  jobTypeName: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#111827',
    flex: 1,
  },
  // Job Content Modal styles
  modalHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  modalHeaderIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  jobContentBody: {
    paddingHorizontal: 20,
    paddingVertical: 20,
  },
  jobContentText: {
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    color: '#374151',
    lineHeight: 24,
    textAlign: 'left',
  },
  // Commute Modal styles
  commuteIconContainer: {
    position: 'relative',
    width: 20,
    height: 20,
  },
  footstepOverlay: {
    position: 'absolute',
    right: -2,
    bottom: -2,
    width: 12,
    height: 12,
  },
  commuteOptions: {
    marginTop: 16,
  },
  commuteOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  commuteOptionIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  commuteOptionText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#374151',
  },
  // Transport Modal styles
  transportOptions: {
    marginTop: 16,
  },
  transportOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  transportOptionIcon: {
    fontSize: 20,
    marginRight: 12,
    width: 24,
    textAlign: 'center',
  },
  transportOptionText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#374151',
  },
  // Work Hours Modal styles
  workHoursSection: {
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  workHoursSectionTitle: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: '#111827',
    marginBottom: 8,
  },
  workHoursDaysRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  workHoursBadgesRow: {
    flexDirection: 'row',
    flexWrap: 'nowrap',
    flex: 1,
    justifyContent: 'space-between',
  },
  workHoursTimeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  workHoursTimeText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#374151',
  },
  badge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    marginRight: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#e8a63f',
  },
  inactiveBadge: {
    backgroundColor: '#9ca3af',
  },
  inactiveEnglishText: {
    fontSize: 8,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
    lineHeight: 10,
  },
  inactiveJapaneseText: {
    fontSize: 6,
    fontFamily: 'Inter-Medium',
    color: '#ffffff',
    lineHeight: 8,
  },
  // Benefits Modal styles
  benefitsOptions: {
    marginTop: 16,
  },
  benefitOption: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  benefitIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#faf0e6',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  benefitOptionText: {
    fontSize: 16,
    fontFamily: 'Inter-Medium',
    color: '#3B82F6',
  },
  iconSeparatorLine: {
    position: 'absolute',
    top: 56,
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: '#e5e7eb',
    zIndex: 1,
  },
});