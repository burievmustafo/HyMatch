import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Icon } from '@/components/IconSet';
import { useLanguage } from '@/contexts/LanguageContext';

export default function OffersScreen() {
  const router = useRouter();
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.container}>
      {/* Header with back, title, and filter */}
      <View style={styles.headerRow}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backBtn}>
          <Icon name="chevron-down" size={20} color="#374151" style={{ transform: [{ rotate: '90deg' }] }} />
        </TouchableOpacity>
        <View style={styles.titleRow}>
          <View style={[styles.roundIcon, { backgroundColor: '#87CEEB' }]}>
            <Icon name="mail" size={16} color="#ffffff" />
          </View>
          <Text style={styles.titleText}>{t('offers.title')}</Text>
          <View style={[styles.roundIcon, { backgroundColor: '#D97706' }]}>
            <Icon name="alert-circle" size={16} color="#ffffff" />
          </View>
        </View>
        <TouchableOpacity style={styles.filterBtn} onPress={() => router.push('/filter')}>
          <Image
            source={require('../assets/images/icon/filter.png')}
            style={{ width: 24, height: 24 }}
            resizeMode="contain"
          />
        </TouchableOpacity>
      </View>

      {/* Small beige bar with info */}
      <View style={styles.infoBarWrapper}>
        <View style={styles.infoBar}>
          <Icon name="alert-circle" size={14} color="#EF4444" style={{ marginRight: 6 }} />
          <Text style={styles.infoText}>{t('offers.progressingOffers')}</Text>
          <Text style={styles.infoCount}>0</Text>
          <Text style={styles.infoText}>{t('offers.count')}</Text>
        </View>
      </View>

      {/* Body */}
      <View style={styles.body}>
        <Text style={styles.emptyText}>{t('offers.noJobs')}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  headerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: 12,
    height: 80,
    paddingBottom: 12,
    backgroundColor: '#ffffff',
    justifyContent: 'space-between',
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F3F4F6',
  },
  filterBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#c5a06d',
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  roundIcon: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  titleText: {
    marginHorizontal: 8,
    fontSize: 18,
    color: '#111827',
    fontFamily: 'Inter-SemiBold',
  },
  infoBarWrapper: {
    backgroundColor: '#EDE0D1',
    borderBottomColor: '#e5e7eb',
    borderBottomWidth: 1,
  },
  infoBar: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
  },
  infoText: { fontSize: 12, color: '#374151', fontFamily: 'Inter-Medium' },
  infoCount: { fontSize: 12, color: '#2563eb', marginHorizontal: 2, fontFamily: 'Inter-Bold' },
  body: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  emptyText: { fontSize: 16, color: '#6b7280', fontFamily: 'Inter-Regular' },
});


