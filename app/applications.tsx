import React from 'react';
import { SafeAreaView, View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { useRouter } from 'expo-router';
import { Icon } from '@/components/IconSet';
import { useLanguage } from '@/contexts/LanguageContext';

export default function ApplicationsScreen() {
  const router = useRouter();
  const { t } = useLanguage();
  const now = new Date();
  const year = now.getFullYear();
  const month = now.getMonth() + 1;
  const day = now.getDate();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.topBar}>
        <View style={styles.topRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Icon name="chevron-down" size={20} color="#374151" style={{ transform: [{ rotate: '90deg' }] }} />
          </TouchableOpacity>
          <Text style={styles.topBarText}>
            {t('applications.headerTitle')}
            <Text style={styles.topBarCount}>0{t('applications.count')}</Text>
          </Text>
          <TouchableOpacity style={styles.filterBtn} onPress={() => router.push('/filter')}>
            <Image
              source={require('../assets/images/icon/filter.png')}
              style={{ width: 24, height: 24 }}
              resizeMode="contain"
            />
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.body}>
        <Text style={styles.emptyText}>{t('applications.noJobs')}</Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ffffff',
  },
  topBar: {
    backgroundColor: '#F1E3D3',
    height: 90,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    justifyContent: 'flex-end',
    paddingBottom: 16,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  topBarText: {
    fontSize: 14,
    color: '#374151',
    fontFamily: 'Inter-Medium',
    textAlign: 'center',
    flex: 1,
  },
  topBarCount: {
    color: '#2563eb',
  },
  backBtn: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#EAD8C7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  filterBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#c5a06d',
    alignItems: 'center',
    justifyContent: 'center',
  },
  body: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    // no footer here
  },
  emptyText: {
    fontSize: 16,
    color: '#6b7280',
    fontFamily: 'Inter-Regular',
  },
});


