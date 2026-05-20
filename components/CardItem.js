import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

const CardItem = ({
  item,
  onPress,
  variant = 'default', // default, compact, detailed
  showActions = false,
  onEdit = null,
  onDelete = null,
}) => {
  const getStatusColor = (status) => {
    return status === 'Hilang' ? '#FF4444' : '#4CAF50';
  };

  const getKategoriIcon = (kategori) => {
    switch (kategori) {
      case 'Elektronik':
        return 'laptop-outline';
      case 'Aksesoris':
        return 'headset-outline';
      case 'Dokumen':
        return 'document-text-outline';
      default:
        return 'cube-outline';
    }
  };

  const getKategoriColor = (kategori) => {
    switch (kategori) {
      case 'Elektronik':
        return '#4CAF50';
      case 'Aksesoris':
        return '#2196F3';
      case 'Dokumen':
        return '#FF9800';
      default:
        return '#9C27B0';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Tanggal tidak tersedia';
    try {
      const date = new Date(dateString);
      return `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
    } catch {
      return 'Tanggal tidak valid';
    }
  };

  const renderCompact = () => (
    <TouchableOpacity style={styles.compactCard} onPress={onPress}>
      <View style={styles.compactContent}>
        <View>
          <Text style={styles.compactTitle} numberOfLines={1}>
            {item.namaBarang || 'Tanpa Nama'}
          </Text>
          <Text style={styles.compactSubtitle}>
            {item.namaPelapor || 'Unknown'} • {item.lokasi || 'Tidak ada lokasi'}
          </Text>
        </View>
        <View style={[styles.compactStatus, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.compactStatusText}>{item.status || 'Unknown'}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  const renderDetailed = () => (
    <TouchableOpacity style={styles.detailedCard} onPress={onPress}>
      {item.fotoBase64 ? (
        <Image
          source={{ uri: `data:image/jpeg;base64,${item.fotoBase64}` }}
          style={styles.detailedImage}
        />
      ) : (
        <View style={[styles.detailedImage, styles.noImage]}>
          <Ionicons name="camera-outline" size={30} color="#CCCCCC" />
        </View>
      )}
      <View style={styles.detailedContent}>
        <View style={styles.detailedHeader}>
          <Text style={styles.detailedTitle} numberOfLines={1}>
            {item.namaBarang || 'Tanpa Nama'}
          </Text>
          <View style={[styles.detailedStatus, { backgroundColor: getStatusColor(item.status) }]}>
            <Text style={styles.detailedStatusText}>{item.status || 'Unknown'}</Text>
          </View>
        </View>
        <Text style={styles.detailedInfo}>Pelapor: {item.namaPelapor || '-'}</Text>
        <Text style={styles.detailedInfo}>📍 {item.lokasi || '-'}</Text>
        <View style={styles.detailedFooter}>
          <View style={[styles.categoryTag, { backgroundColor: getKategoriColor(item.kategoriBarang) + '20' }]}>
            <Ionicons name={getKategoriIcon(item.kategoriBarang)} size={12} color={getKategoriColor(item.kategoriBarang)} />
            <Text style={[styles.categoryText, { color: getKategoriColor(item.kategoriBarang) }]}>
              {item.kategoriBarang || 'Lainnya'}
            </Text>
          </View>
          <Text style={styles.detailedDate}>{formatDate(item.tanggalLaporan)}</Text>
        </View>
        {showActions && (
          <View style={styles.actionButtons}>
            {onEdit && (
              <TouchableOpacity style={styles.editButton} onPress={onEdit}>
                <Ionicons name="create-outline" size={18} color="#2196F3" />
                <Text style={styles.editButtonText}>Edit</Text>
              </TouchableOpacity>
            )}
            {onDelete && (
              <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
                <Ionicons name="trash-outline" size={18} color="#FF4444" />
                <Text style={styles.deleteButtonText}>Hapus</Text>
              </TouchableOpacity>
            )}
          </View>
        )}
      </View>
    </TouchableOpacity>
  );

  const renderDefault = () => (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.cardHeader}>
        <View style={styles.cardIcon}>
          <Ionicons name={getKategoriIcon(item.kategoriBarang)} size={24} color="#4CAF50" />
        </View>
        <View style={[styles.statusBadge, { backgroundColor: getStatusColor(item.status) }]}>
          <Text style={styles.statusText}>{item.status || 'Unknown'}</Text>
        </View>
      </View>
      <Text style={styles.cardTitle} numberOfLines={1}>
        {item.namaBarang || 'Tanpa Nama'}
      </Text>
      <Text style={styles.cardSubtitle}>Pelapor: {item.namaPelapor || '-'}</Text>
      <Text style={styles.cardLocation}>📍 {item.lokasi || '-'}</Text>
      <View style={styles.cardFooter}>
        <View style={[styles.categoryTagSmall, { backgroundColor: getKategoriColor(item.kategoriBarang) + '20' }]}>
          <Ionicons name={getKategoriIcon(item.kategoriBarang)} size={10} color={getKategoriColor(item.kategoriBarang)} />
          <Text style={[styles.categoryTextSmall, { color: getKategoriColor(item.kategoriBarang) }]}>
            {item.kategoriBarang || 'Lainnya'}
          </Text>
        </View>
        <Text style={styles.cardDate}>{formatDate(item.tanggalLaporan)}</Text>
      </View>
      {showActions && (
        <View style={styles.actionButtons}>
          {onEdit && (
            <TouchableOpacity style={styles.editButton} onPress={onEdit}>
              <Ionicons name="create-outline" size={16} color="#2196F3" />
              <Text style={styles.editButtonText}>Edit</Text>
            </TouchableOpacity>
          )}
          {onDelete && (
            <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
              <Ionicons name="trash-outline" size={16} color="#FF4444" />
              <Text style={styles.deleteButtonText}>Hapus</Text>
            </TouchableOpacity>
          )}
        </View>
      )}
    </TouchableOpacity>
  );

  switch (variant) {
    case 'compact':
      return renderCompact();
    case 'detailed':
      return renderDetailed();
    default:
      return renderDefault();
  }
};

const styles = StyleSheet.create({
  // Default Card Styles
  card: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#E8F5E9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 6,
  },
  statusText: {
    color: 'white',
    fontSize: 12,
    fontWeight: 'bold',
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 13,
    color: '#666',
    marginBottom: 4,
  },
  cardLocation: {
    fontSize: 12,
    color: '#999',
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  categoryTagSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    gap: 4,
  },
  categoryTextSmall: {
    fontSize: 10,
    fontWeight: '500',
  },
  cardDate: {
    fontSize: 11,
    color: '#BBB',
  },
  // Compact Card Styles
  compactCard: {
    backgroundColor: 'white',
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    elevation: 1,
  },
  compactContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  compactTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    maxWidth: 200,
  },
  compactSubtitle: {
    fontSize: 11,
    color: '#999',
    marginTop: 2,
  },
  compactStatus: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 4,
  },
  compactStatusText: {
    color: 'white',
    fontSize: 10,
    fontWeight: 'bold',
  },
  // Detailed Card Styles
  detailedCard: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginBottom: 12,
    overflow: 'hidden',
    elevation: 2,
  },
  detailedImage: {
    width: '100%',
    height: 150,
    resizeMode: 'cover',
  },
  noImage: {
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailedContent: {
    padding: 12,
  },
  detailedHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  detailedTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
    marginRight: 8,
  },
  detailedStatus: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 6,
  },
  detailedStatusText: {
    color: 'white',
    fontSize: 11,
    fontWeight: 'bold',
  },
  detailedInfo: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  detailedFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 8,
  },
  categoryTag: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  categoryText: {
    fontSize: 11,
    fontWeight: '500',
  },
  detailedDate: {
    fontSize: 11,
    color: '#BBB',
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    gap: 12,
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  editButtonText: {
    fontSize: 12,
    color: '#2196F3',
  },
  deleteButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  deleteButtonText: {
    fontSize: 12,
    color: '#FF4444',
  },
});

export default CardItem;