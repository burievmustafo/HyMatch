import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Job } from '@/types/Job';
import { JobTypeIcon } from './JobTypeIcon';
import { WorkDayBadge } from './WorkDayBadge';
import { Clock, MapPin, BookOpen } from 'lucide-react-native';
import { useLanguage } from '@/contexts/LanguageContext';

interface JobListItemProps {
  job: Job;
  onPress?: () => void;
}

export function JobListItem({ job, onPress }: JobListItemProps) {
  const { t, language } = useLanguage();
  
  // Translate job title based on language
  const getTranslatedTitle = (title: string, type: string) => {
    if (language === 'ja') {
      // Japanese translations
      const titleMap: Record<string, string> = {
        'Light Packaging Work': '軽作業・梱包作業',
        'Food Delivery Rider': 'フードデリバリーライダー',
        'Kitchen Assistant': 'キッチンアシスタント',
        'Data Entry Specialist': 'データ入力専門家',
        'Electronics Store Assistant': '家電量販店アシスタント',
        'Hotel Housekeeping': 'ホテルハウスキーピング',
        'Site Helper': '現場作業員',
        'Server & Cashier': 'サーバー・レジ係',
        'Inventory Management': '在庫管理',
        'Package Courier': '宅配便配達員',
        'Bakery Assistant': 'ベーカリーアシスタント',
        'Reception Desk': '受付業務',
        'Convenience Store Clerk': 'コンビニ店員',
        'Office Building Maintenance': 'オフィスビルメンテナンス',
        'Interior Finishing': '内装仕上げ',
        'Sushi Kitchen Helper': '寿司キッチンヘルパー',
        'E-commerce Fulfillment': 'ECフルフィルメント',
        'Grocery Delivery Driver': '食料品配達ドライバー',
        'Ramen Shop Cook': 'ラーメン店調理師',
        'Customer Support': 'カスタマーサポート',
      };
      
      const typeMap: Record<string, string> = {
        'warehouse': '倉庫',
        'delivery': '配達',
        'cooking': '調理',
        'office': 'オフィス',
        'retail': '小売',
        'cleaning': '清掃',
        'construction': '建設',
        'restaurant': 'レストラン',
      };
      
      let translatedTitle = title;
      Object.entries(titleMap).forEach(([en, ja]) => {
        translatedTitle = translatedTitle.replace(en, ja);
      });
      
      const jaType = typeMap[type] || type;
      translatedTitle = translatedTitle.replace(/【[^】]+】/, `【${jaType}】`);
      
      return translatedTitle;
    } else if (language === 'uz') {
      // Uzbek translations
      const titleMap: Record<string, string> = {
        'Light Packaging Work': 'Yengil qadoqlash ishi',
        'Food Delivery Rider': 'Ovqat yetkazib beruvchi',
        'Kitchen Assistant': 'Oshxona yordamchisi',
        'Data Entry Specialist': 'Ma\'lumot kiritish mutaxassisi',
        'Electronics Store Assistant': 'Elektronika do\'koni yordamchisi',
        'Hotel Housekeeping': 'Mehmonxona xizmatkori',
        'Site Helper': 'Ish joyi yordamchisi',
        'Server & Cashier': 'Ofitsiant va kassir',
        'Inventory Management': 'Zaxira boshqaruvi',
        'Package Courier': 'Pochta kuryeri',
        'Bakery Assistant': 'Nonvoyxona yordamchisi',
        'Reception Desk': 'Qabul stoli',
        'Convenience Store Clerk': 'Qulaylik do\'koni xodimi',
        'Office Building Maintenance': 'Ofis binosi texnik xizmati',
        'Interior Finishing': 'Ichki bezak',
        'Sushi Kitchen Helper': 'Sushi oshxonasi yordamchisi',
        'E-commerce Fulfillment': 'Elektron tijorat bajarilishi',
        'Grocery Delivery Driver': 'Oziq-ovqat yetkazib beruvchi haydovchi',
        'Ramen Shop Cook': 'Ramen do\'koni oshpazi',
        'Customer Support': 'Mijozlar qo\'llab-quvvatlash',
      };
      
      const typeMap: Record<string, string> = {
        'warehouse': 'Ombor',
        'delivery': 'Yetkazib berish',
        'cooking': 'Oshpazlik',
        'office': 'Ofis',
        'retail': 'Chakana savdo',
        'cleaning': 'Tozalash',
        'construction': 'Qurilish',
        'restaurant': 'Restoran',
      };
      
      let translatedTitle = title;
      Object.entries(titleMap).forEach(([en, uz]) => {
        translatedTitle = translatedTitle.replace(en, uz);
      });
      
      const uzType = typeMap[type] || type;
      translatedTitle = translatedTitle.replace(/【[^】]+】/, `【${uzType}】`);
      
      return translatedTitle;
    }
    
    return title; // English (default)
  };
  
  // Translate commute time
  const getTranslatedCommuteTime = (commuteTime: string) => {
    if (language === 'ja') {
      return commuteTime.replace(/minutes?/gi, '分');
    } else if (language === 'uz') {
      return commuteTime.replace(/minutes?/gi, 'daqiqa');
    }
    return commuteTime;
  };
  
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View style={styles.header}>
        <JobTypeIcon type={job.type} size={40} />
        <View style={styles.titleContainer}>
          <Text style={styles.title} numberOfLines={2}>{getTranslatedTitle(job.title, job.type)}</Text>
          <Text style={styles.salary}>{job.salary}</Text>
        </View>
      </View>

      <View style={styles.infoContainer}>
        <View style={styles.infoRow}>
          <BookOpen size={14} color="#6b7280" />
          <Text style={styles.infoText}>{t(`filter.jpLevel.${job.japaneseLevel}`) || job.japaneseLevel}</Text>
        </View>
        <View style={styles.infoRow}>
          <Clock size={14} color="#6b7280" />
          <Text style={styles.infoText}>{getTranslatedCommuteTime(job.commuteTime)}</Text>
        </View>
        <View style={styles.infoRow}>
          <MapPin size={14} color="#6b7280" />
          <Text style={styles.infoText} numberOfLines={1}>{job.location}</Text>
        </View>
      </View>

      <View style={styles.workDaysContainer}>
        {job.workDays.slice(0, 4).map((day, index) => (
          <WorkDayBadge key={index} day={day} size="small" />
        ))}
        {job.workDays.length > 4 && (
          <Text style={styles.moreText}>+{job.workDays.length - 4}</Text>
        )}
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  titleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  title: {
    fontSize: 16,
    fontFamily: 'Inter-SemiBold',
    color: '#1f2937',
    marginBottom: 4,
  },
  salary: {
    fontSize: 14,
    fontFamily: 'Inter-Bold',
    color: '#3B82F6',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  infoText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#6b7280',
    marginLeft: 4,
  },
  workDaysContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  moreText: {
    fontSize: 12,
    fontFamily: 'Inter-Medium',
    color: '#6b7280',
    marginLeft: 4,
  },
});