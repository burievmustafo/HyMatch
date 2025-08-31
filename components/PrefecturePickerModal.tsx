import React, { useState } from 'react';
import { Modal, View, Text, TouchableOpacity, FlatList, StyleSheet, TextInput } from 'react-native';
import { Prefecture } from '@/data/prefectures';
import { X } from 'lucide-react-native';
import { useLanguage } from '@/contexts/LanguageContext';

interface PrefecturePickerModalProps {
  visible: boolean;
  onClose: () => void;
  onSelect: (prefecture: Prefecture) => void;
  prefectures: Prefecture[];
}

export const PrefecturePickerModal: React.FC<PrefecturePickerModalProps> = ({
  visible,
  onClose,
  onSelect,
  prefectures,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useLanguage();
  
  const filteredPrefectures = prefectures.filter(pref => 
    pref.name_jp.includes(searchQuery) || pref.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <Modal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <View style={styles.modalHeader}>
            <Text style={styles.modalTitle}>{t('profile.selectPrefecture')}</Text>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <X size={24} color="#666" />
            </TouchableOpacity>
          </View>
          
          <View style={styles.searchContainer}>
            <TextInput
              style={styles.searchInput}
              placeholder={t('profile.selectPrefecture')}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholderTextColor="#999"
            />
          </View>
          
          <FlatList
            data={filteredPrefectures}
            keyExtractor={(item) => item.id}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.prefectureItem}
                onPress={() => onSelect(item)}
              >
                <Text style={styles.prefectureText}>{item.name_jp}</Text>
                <Text style={styles.prefectureSubtext}>({item.name})</Text>
              </TouchableOpacity>
            )}
            contentContainerStyle={styles.listContent}
          />
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#fff',
  },
  modalContent: {
    flex: 1,
    backgroundColor: '#fff',
    marginTop: 50, // Space for status bar
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    backgroundColor: '#fff',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  closeButton: {
    padding: 5,
  },
  searchContainer: {
    padding: 15,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
  },
  searchInput: {
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    padding: 10,
    fontSize: 16,
    color: '#333',
  },
  listContent: {
    padding: 15,
  },
  prefectureItem: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#eee',
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  prefectureText: {
    fontSize: 16,
    color: '#333',
  },
  prefectureSubtext: {
    fontSize: 14,
    color: '#999',
  },
});
