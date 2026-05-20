import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  RefreshControl,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import axios from 'axios';
import { ButtonCustom, ErrorPopup, useErrorPopup, LoadingSpinner } from '../components';

const API_URL = 'http://10.1.14.16:5237/api/Laporan';

export default function Dashboard({ navigation }) {
  const [stats, setStats] = useState({
    total: 0,
    hilang: 0,
    ditemukan: 0,
  });
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);
  const { showError, ErrorPopupComponent } = useErrorPopup();

  const loadData = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      
      if (response.data && response.data.success) {
        const reports = response.data.data;
        const total = reports.length;
        const hilang = reports.filter(r => r.status === 'Hilang').length;
        const ditemukan = reports.filter(r => r.status === 'Ditemukan').length;
        
        setStats({ total, hilang, ditemukan });
      } else {
        showError(
          'Gagal Memuat Data',
          'Server mengembalikan response yang tidak valid.',
          response.data?.message,
          loadData,
          'error'
        );
      }
    } catch (error) {
      console.error('Error loading data:', error);
      let errorMessage = 'Gagal memuat data statistik';
      if (error.message === 'Network Error') {
        errorMessage = 'Koneksi gagal. Pastikan server berjalan.';
      }
      showError('Koneksi Gagal', errorMessage, error.message, loadData, 'error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
    const unsubscribe = navigation.addListener('focus', () => {
      loadData();
    });
    return unsubscribe;
  }, [navigation]);

  const onRefresh = async () => {
    setRefreshing(true);
    await loadData();
  };

  const StatCard = ({ title, value, icon, color, bgColor, onPress }) => (
    <TouchableOpacity style={[styles.statCard, { backgroundColor: bgColor }]} onPress={onPress}>
      <View style={[styles.statIcon, { backgroundColor: color }]}>
        <Ionicons name={icon} size={24} color="white" />
      </View>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statTitle}>{title}</Text>
    </TouchableOpacity>
  );

  if (loading && !refreshing) {
    return <LoadingSpinner visible={true} message="Memuat data dashboard..." />;
  }

  return (
    <ScrollView 
      style={styles.container}
      showsVerticalScrollIndicator={false}
      refreshControl={
        <RefreshControl 
          refreshing={refreshing} 
          onRefresh={onRefresh}
          colors={['#4CAF50']}
          tintColor="#4CAF50"
        />
      }
    >
      <ErrorPopupComponent />

      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerOverlay}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.headerTitle}>FindIt</Text>
              <Text style={styles.headerSubtitle}>Lost & Found Kampus</Text>
            </View>
            <View style={styles.logoContainer}>
              <Ionicons name="search" size={40} color="white" />
            </View>
          </View>
          
          <View style={styles.welcomeBox}>
            <Text style={styles.welcomeText}>Selamat Datang di</Text>
            <Text style={styles.welcomeName}>FindIt App</Text>
            <Text style={styles.welcomeDesc}>Laporkan barang hilang atau temukan barang Anda</Text>
          </View>
        </View>
      </View>

      {/* Stats Section */}
      <View style={styles.statsSection}>
        <Text style={styles.sectionTitle}>Ringkasan Laporan</Text>
        <View style={styles.statsRow}>
          <StatCard
            title="Total Laporan"
            value={stats.total}
            icon="document-text"
            color="#4CAF50"
            bgColor="white"
            onPress={() => navigation.navigate('ListLaporan')}
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            title="Barang Hilang"
            value={stats.hilang}
            icon="sad-outline"
            color="#FF4444"
            bgColor="white"
            onPress={() => navigation.navigate('ListLaporan')}
          />
          <StatCard
            title="Barang Ditemukan"
            value={stats.ditemukan}
            icon="happy-outline"
            color="#4CAF50"
            bgColor="white"
            onPress={() => navigation.navigate('ListLaporan')}
          />
        </View>
      </View>

      {/* Quick Action Buttons */}
      <View style={styles.buttonsContainer}>
        <ButtonCustom
          title="Laporkan Barang Hilang/Ditemukan"
          onPress={() => navigation.navigate('TambahLaporan')}
          variant="primary"
          icon="add-circle"
          size="large"
          fullWidth
        />

        <ButtonCustom
          title="Lihat Daftar Laporan"
          onPress={() => navigation.navigate('ListLaporan')}
          variant="secondary"
          icon="list"
          size="large"
          fullWidth
        />
      </View>

      {/* Footer */}
      <View style={styles.footer}>
        <Text style={styles.footerText}>Politeknik Astra</Text>
        <Text style={styles.footerSubText}>© 2024 - FindIt Lost & Found</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  header: {
    backgroundColor: '#4CAF50',
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    overflow: 'hidden',
  },
  headerOverlay: {
    padding: 20,
    paddingTop: 50,
    paddingBottom: 30,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
  },
  headerSubtitle: {
    fontSize: 12,
    color: 'rgba(255,255,255,0.8)',
    marginTop: 2,
  },
  logoContainer: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: 'rgba(255,255,255,0.2)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  welcomeBox: {
    marginTop: 10,
  },
  welcomeText: {
    fontSize: 14,
    color: 'rgba(255,255,255,0.8)',
  },
  welcomeName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: 'white',
    marginTop: 4,
  },
  welcomeDesc: {
    fontSize: 13,
    color: 'rgba(255,255,255,0.7)',
    marginTop: 8,
  },
  statsSection: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 15,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
    gap: 15,
  },
  statCard: {
    flex: 1,
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  statIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },
  statValue: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  statTitle: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  buttonsContainer: {
    paddingHorizontal: 20,
    gap: 12,
  },
  footer: {
    padding: 20,
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
    marginTop: 20,
  },
  footerText: {
    fontSize: 12,
    color: '#999',
  },
  footerSubText: {
    fontSize: 10,
    color: '#bbb',
    marginTop: 4,
  },
});