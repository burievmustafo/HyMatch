import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLanguage } from '@/contexts/LanguageContext';

interface WorkDayBadgeProps {
  day: string;
  size?: 'small' | 'normal';
}

export function WorkDayBadge({ day, size = 'normal' }: WorkDayBadgeProps) {
  const { t } = useLanguage();
  const isWeekend = day === 'Sat' || day === 'Sun';
  const isSmall = size === 'small';
  const isGrey = day === 'Wed' || day === 'Thu'; // 1-2 ta badge uchun kulrang rang

  const englishDay = day;
  const japaneseDay = t(`days.${day.toLowerCase().slice(0, 3)}`);

  return (
    <View
      style={[
        styles.badge,
        isWeekend && styles.weekendBadge,
        isGrey && styles.greyBadge,
        isSmall && styles.smallBadge,
      ]}
    >
      <Text
        style={[
          styles.englishText,
          isWeekend && styles.weekendText,
          isSmall && styles.smallEnglishText,
        ]}
      >
        {englishDay}
      </Text>
      <Text
        style={[
          styles.japaneseText,
          isWeekend && styles.weekendText,
          isSmall && styles.smallJapaneseText,
        ]}
      >
        {japaneseDay}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    width: 43,
    height: 43,
    borderRadius: 22,
    backgroundColor: '#e8a63f',
    marginRight: 6,
    marginBottom: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  smallBadge: {
    width: 36,
    height: 36,
    borderRadius: 18,
    marginRight: 4,
    marginBottom: 0,
  },
  weekendBadge: {
    backgroundColor: '#9ca3af',
  },
  greyBadge: {
    backgroundColor: '#a3a6a0',
  },
  englishText: {
    fontSize: 12,
    fontFamily: 'Inter-Bold',
    color: '#ffffff',
    lineHeight: 14,
  },
  japaneseText: {
    fontSize: 10,
    fontFamily: 'Inter-Medium',
    color: '#ffffff',
    lineHeight: 12,
  },
  smallEnglishText: {
    fontSize: 10,
    lineHeight: 12,
  },
  smallJapaneseText: {
    fontSize: 8,
    lineHeight: 10,
  },
  weekendText: {
    color: '#ffffff',
  },
});