import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  Share,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ButtonCustom, ErrorPopup, useErrorPopup } from '../components';

export default function DetailLaporan({ route, navigation }) {
  const { laporan } = route.params;
  const { showError, ErrorPopupComponent } = useErrorPopup();

  const getStatusColor = (status) => {
    return status === 'Hilang' ? '#FF4444' : '#4CAF50';
  };

  const getKategoriIcon = (kategori) => {
    switch(kategori) {
      case 'Elektronik': return 'laptop-outline';
      case 'Aksesoris': return 'headset-outline';
      case 'Dokumen': return 'document-text-outline';
      default: return 'cube-outline';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'Tanggal tidak tersedia';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return 'Tanggal tidak valid';
    }
  };

  const handleShare = async () => {
    try {
      await Share.share({
        message: `[${laporan.status}] ${laporan.namaBarang}\nLokasi: ${laporan.lokasi}\nPelapor: ${laporan.namaPelapor}\nDeskripsi: ${laporan.deskripsi}`,
        title: `Info Barang ${laporan.status}`,
      });
    } catch (error) {
      showError('Gagal Berbagi', 'Tidak dapat membagikan informasi', error.message, null, 'error');
    }
  };

  const InfoRow = ({ icon, label, value }) => (
    <View style={styles.infoRow}>
      <View style={styles.infoIcon}>
        <Ionicons name={icon} size={20} color="#666" />
      </View>
      <View style={styles.infoContent}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value || '-'}</Text>
      </View>
    </View>
  );

  if (!laporan) {
    return (
      <View style={styles.centerContainer}>
        <ErrorPopupComponent />
        <Text style={styles.errorText}>Data tidak ditemukan</Text>
        <ButtonCustom title="Kembali" onPress={() => navigation.goBack()} variant="primary" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <ErrorPopupComponent />
      <View style={styles.card}>
        {laporan.fotoBase64 ? (
          <Image
            source={{ uri: `data:image/jpeg;base64,${laporan.fotoBase64}` }}
            style={styles.image}
          />
        ) : (
          <View style={styles.noImage}>
            <Ionicons name="camera-outline" size={48} color="#CCCCCC" />
            <Text style={styles.noImageText}>Tidak ada foto</Text>
          </View>
        )}

        <View style={[styles.statusContainer, { backgroundColor: getStatusColor(laporan.status) + '10' }]}>
          <View style={[styles.statusDot, { backgroundColor: getStatusColor(laporan.status) }]} />
          <Text style={[styles.statusText, { color: getStatusColor(laporan.status) }]}>
            {laporan.status || 'Unknown'}
          </Text>
        </View>

        <Text style={styles.title}>{laporan.namaBarang || 'Tanpa Nama'}</Text>

        <View style={styles.infoContainer}>
          <InfoRow 
            icon="person-outline" 
            label="Nama Pelapor" 
            value={laporan.namaPelapor} 
          />
          <InfoRow 
            icon={getKategoriIcon(laporan.kategoriBarang)} 
            label="Kategori" 
            value={laporan.kategoriBarang} 
          />
          <InfoRow 
            icon="location-outline" 
            label="Lokasi" 
            value={laporan.lokasi} 
          />
          <InfoRow 
            icon="calendar-outline" 
            label="Tanggal Laporan" 
            value={formatDate(laporan.tanggalLaporan)} 
          />
        </View>

        <View style={styles.descContainer}>
          <Text style={styles.descLabel}>Deskripsi</Text>
          <Text style={styles.descText}>{laporan.deskripsi || 'Tidak ada deskripsi'}</Text>
        </View>

        <View style={styles.buttonContainer}>
          <ButtonCustom
            title="Kembali"
            onPress={() => navigation.goBack()}
            variant="secondary"
            icon="arrow-back"
            size="medium"
          />
          <ButtonCustom
            title="Bagikan"
            onPress={handleShare}
            variant="primary"
            icon="share-social"
            size="medium"
          />
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  card: {
    backgroundColor: 'white',
    margin: 16,
    borderRadius: 12,
    overflow: 'hidden',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  image: {
    width: '100%',
    height: 300,
    resizeMode: 'cover',
  },
  noImage: {
    width: '100%',
    height: 200,
    backgroundColor: '#F5F5F5',
    justifyContent: 'center',
    alignItems: 'center',
  },
  noImageText: {
    marginTop: 8,
    color: '#999',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    margin: 16,
    marginBottom: 0,
    borderRadius: 8,
  },
  statusDot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginRight: 8,
  },
  statusText: {
    fontSize: 14,
    fontWeight: 'bold',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    margin: 16,
    marginTop: 12,
  },
  infoContainer: {
    paddingHorizontal: 16,
  },
  infoRow: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  infoIcon: {
    width: 30,
  },
  infoContent: {
    flex: 1,
  },
  infoLabel: {
    fontSize: 12,
    color: '#999',
    marginBottom: 2,
  },
  infoValue: {
    fontSize: 16,
    color: '#333',
    fontWeight: '500',
  },
  descContainer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    marginTop: 8,
  },
  descLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 8,
  },
  descText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 22,
    textAlign: 'justify',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F5F5F5',
    padding: 20,
  },
  errorText: {
    fontSize: 16,
    color: '#FF4444',
    marginBottom: 20,
    textAlign: 'center',
  },
});