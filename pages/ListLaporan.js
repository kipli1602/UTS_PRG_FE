import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TextInput,
  TouchableOpacity,
  RefreshControl,
  Modal,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { CardItem, ErrorPopup, useErrorPopup, LoadingSpinner, ButtonCustom } from '../components';

const API_URL = 'http://10.1.14.16:5237/api/Laporan';

export default function ListLaporan({ navigation }) {
  const [laporans, setLaporans] = useState([]);
  const [filteredLaporans, setFilteredLaporans] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const [modalVisible, setModalVisible] = useState(false);
  const [sortOrder, setSortOrder] = useState('terbaru');
  const { showError, ErrorPopupComponent } = useErrorPopup();

  const categories = ['Semua', 'Elektronik', 'Aksesoris', 'Dokumen', 'Lainnya'];

  const fetchLaporans = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      
      if (response.data && response.data.success) {
        setLaporans(response.data.data);
        setFilteredLaporans(response.data.data);
      } else {
        showError(
          'Gagal Memuat Data',
          'Server mengembalikan response yang tidak valid.',
          response.data?.message,
          fetchLaporans,
          'error'
        );
      }
    } catch (error) {
      console.error('Error:', error);
      let errorMessage = 'Gagal memuat data laporan';
      if (error.message === 'Network Error') {
        errorMessage = 'Koneksi gagal. Pastikan server berjalan.';
      }
      showError('Koneksi Gagal', errorMessage, error.message, fetchLaporans, 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchLaporans();
    const unsubscribe = navigation.addListener('focus', () => {
      fetchLaporans();
    });
    return unsubscribe;
  }, [navigation]);

  useEffect(() => {
    let filtered = [...laporans];

    if (searchQuery.trim() !== '') {
      filtered = filtered.filter((item) =>
        item.namaBarang?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (selectedCategory !== 'Semua') {
      filtered = filtered.filter((item) => 
        item.kategoriBarang === selectedCategory
      );
    }

    filtered.sort((a, b) => {
      const dateA = new Date(a.tanggalLaporan);
      const dateB = new Date(b.tanggalLaporan);
      return sortOrder === 'terbaru' ? dateB - dateA : dateA - dateB;
    });

    setFilteredLaporans(filtered);
  }, [searchQuery, laporans, selectedCategory, sortOrder]);

  const onRefresh = () => {
    setRefreshing(true);
    fetchLaporans();
  };

  if (loading && !refreshing) {
    return <LoadingSpinner visible={true} message="Memuat data laporan..." />;
  }

  return (
    <View style={styles.container}>
      <ErrorPopupComponent />

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#999" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Cari berdasarkan nama barang..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          placeholderTextColor="#999"
        />
        {searchQuery !== '' && (
          <TouchableOpacity onPress={() => setSearchQuery('')}>
            <Ionicons name="close-circle" size={20} color="#999" />
          </TouchableOpacity>
        )}
      </View>

      {/* Filter and Sort Bar */}
      <View style={styles.filterBar}>
        <TouchableOpacity 
          style={styles.filterButton}
          onPress={() => setModalVisible(true)}
        >
          <Ionicons name="filter" size={18} color="#4CAF50" />
          <Text style={styles.filterButtonText}>
            {selectedCategory === 'Semua' ? 'Filter' : selectedCategory}
          </Text>
          <Ionicons name="chevron-down" size={16} color="#4CAF50" />
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.sortButton}
          onPress={() => setSortOrder(sortOrder === 'terbaru' ? 'terlama' : 'terbaru')}
        >
          <Ionicons name="time-outline" size={18} color="#4CAF50" />
          <Text style={styles.sortButtonText}>
            {sortOrder === 'terbaru' ? 'Terbaru' : 'Terlama'}
          </Text>
          <Ionicons 
            name={sortOrder === 'terbaru' ? 'arrow-down' : 'arrow-up'} 
            size={14} 
            color="#4CAF50" 
          />
        </TouchableOpacity>
      </View>

      {/* Active Filters */}
      {(selectedCategory !== 'Semua' || searchQuery !== '') && (
        <View style={styles.activeFilters}>
          {selectedCategory !== 'Semua' && (
            <TouchableOpacity 
              style={styles.filterChip}
              onPress={() => setSelectedCategory('Semua')}
            >
              <Text style={styles.filterChipText}>{selectedCategory}</Text>
              <Ionicons name="close-circle" size={16} color="#4CAF50" />
            </TouchableOpacity>
          )}
          {searchQuery !== '' && (
            <TouchableOpacity 
              style={styles.filterChip}
              onPress={() => setSearchQuery('')}
            >
              <Text style={styles.filterChipText}>Cari: {searchQuery}</Text>
              <Ionicons name="close-circle" size={16} color="#4CAF50" />
            </TouchableOpacity>
          )}
        </View>
      )}

      {/* Result Info */}
      <View style={styles.resultInfo}>
        <Text style={styles.resultText}>
          Menampilkan {filteredLaporans.length} dari {laporans.length} laporan
        </Text>
      </View>

      {/* Modal Pilih Kategori */}
      <Modal
        animationType="slide"
        transparent={true}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setModalVisible(false)}
        >
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Pilih Kategori</Text>
              <TouchableOpacity onPress={() => setModalVisible(false)}>
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            {categories.map((category) => (
              <TouchableOpacity
                key={category}
                style={[
                  styles.modalItem,
                  selectedCategory === category && styles.modalItemSelected
                ]}
                onPress={() => {
                  setSelectedCategory(category);
                  setModalVisible(false);
                }}
              >
                <Text style={[
                  styles.modalItemText,
                  selectedCategory === category && styles.modalItemTextSelected
                ]}>
                  {category}
                </Text>
                {selectedCategory === category && (
                  <Ionicons name="checkmark" size={20} color="#4CAF50" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>

      {filteredLaporans.length === 0 ? (
        <View style={styles.centerContainer}>
          <Ionicons name="document-text-outline" size={64} color="#CCCCCC" />
          <Text style={styles.emptyText}>
            {searchQuery || selectedCategory !== 'Semua' 
              ? 'Tidak ada barang yang sesuai dengan filter' 
              : 'Belum ada laporan'}
          </Text>
          {(searchQuery || selectedCategory !== 'Semua') && (
            <ButtonCustom
              title="Hapus Filter"
              onPress={() => {
                setSearchQuery('');
                setSelectedCategory('Semua');
              }}
              variant="secondary"
              size="small"
            />
          )}
          {!searchQuery && selectedCategory === 'Semua' && (
            <ButtonCustom
              title="+ Buat Laporan Baru"
              onPress={() => navigation.navigate('TambahLaporan')}
              variant="primary"
              size="small"
            />
          )}
        </View>
      ) : (
        <FlatList
          data={filteredLaporans}
          keyExtractor={(item) => item.id?.toString() || Math.random().toString()}
          renderItem={({ item }) => (
            <CardItem
              item={item}
              onPress={() => navigation.navigate('DetailLaporan', { laporan: item })}
              variant="default"
            />
          )}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          contentContainerStyle={styles.listContent}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'white',
    margin: 16,
    marginBottom: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E0E0E0',
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    paddingVertical: 12,
    fontSize: 16,
  },
  filterBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 12,
  },
  filterButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4CAF50',
    gap: 6,
  },
  filterButtonText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  sortButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'white',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#4CAF50',
    gap: 6,
  },
  sortButtonText: {
    fontSize: 14,
    color: '#4CAF50',
    fontWeight: '500',
  },
  activeFilters: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 16,
    marginBottom: 8,
    gap: 8,
  },
  filterChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E8F5E9',
    paddingVertical: 4,
    paddingHorizontal: 10,
    borderRadius: 16,
    gap: 4,
  },
  filterChipText: {
    fontSize: 12,
    color: '#4CAF50',
  },
  resultInfo: {
    paddingHorizontal: 16,
    paddingVertical: 8,
  },
  resultText: {
    fontSize: 12,
    color: '#666',
  },
  listContent: {
    padding: 16,
    paddingTop: 0,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: '#999',
    textAlign: 'center',
    marginBottom: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    width: '80%',
    maxHeight: '60%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  modalItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
  },
  modalItemSelected: {
    backgroundColor: '#E8F5E9',
  },
  modalItemText: {
    fontSize: 16,
    color: '#333',
  },
  modalItemTextSelected: {
    color: '#4CAF50',
    fontWeight: '500',
  },
});