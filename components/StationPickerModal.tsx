import React, { useState } from 'react';
import { View, Text, StyleSheet, Modal, FlatList, TouchableOpacity, TextInput, SafeAreaView } from 'react-native';
import { X, Search } from 'lucide-react-native';
import { Station, stations } from '@/data/stations';
import { useLanguage } from '@/contexts/LanguageContext';

interface StationPickerModalProps {
  isVisible: boolean;
  onClose: () => void;
  onSelect: (station: Station) => void;
}

export function StationPickerModal({ isVisible, onClose, onSelect }: StationPickerModalProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const { t, language } = useLanguage();

  const handleSelect = (station: Station) => {
    onSelect(station);
    onClose();
  };

  const filteredStations = stations.filter(station =>
    station.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    station.name_jp.toLowerCase().includes(searchQuery.toLowerCase()) ||
    station.name_uz.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal visible={isVisible} animationType="slide" onRequestClose={onClose}>
      <SafeAreaView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>{t('profile.selectStation')}</Text>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <X size={24} color="#333" />
          </TouchableOpacity>
        </View>
        <View style={styles.searchContainer}>
          <Search size={20} color="#999" style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={t('profile.selectStation')}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
        <FlatList
          data={filteredStations}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <TouchableOpacity style={styles.optionButton} onPress={() => handleSelect(item)}>
              <Text style={styles.stationName}>
                {language === 'ja' ? item.name_jp : 
                 language === 'uz' ? item.name_uz : 
                 item.name}
              </Text>
              <Text style={styles.stationLine}>{item.line}</Text>
            </TouchableOpacity>
          )}
          ItemSeparatorComponent={() => <View style={styles.separator} />}
        />
      </SafeAreaView>
    </Modal>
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
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
    backgroundColor: '#fff',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  closeButton: {
    padding: 4,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 16,
    paddingVertical: 8,
  },
  optionButton: {
    padding: 16,
    backgroundColor: '#fff',
  },
  stationName: {
    fontSize: 16,
    color: '#333',
  },
  stationLine: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
  },
  separator: {
    height: 1,
    backgroundColor: '#eee',
  },
});
