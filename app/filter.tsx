import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { SortFilterPanel } from '@/components/SortFilterPanel';

export default function FilterScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <SortFilterPanel
        visible={true}
        onClose={() => router.back()}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
});