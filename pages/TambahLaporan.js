import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  Image,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import axios from 'axios';
import { ButtonCustom, ErrorPopup, useErrorPopup, LoadingSpinner } from '../components';

const API_URL = 'http://10.1.14.16:5237/api/Laporan';

export default function TambahLaporan({ navigation }) {
  const [formData, setFormData] = useState({
    namaPelapor: '',
    namaBarang: '',
    kategoriBarang: 'Elektronik',
    lokasi: '',
    status: 'Hilang',
    deskripsi: '',
    fotoBase64: null,
  });
  const [deskripsiLength, setDeskripsiLength] = useState(0);
  const [photoPreview, setPhotoPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const { showError, ErrorPopupComponent } = useErrorPopup();

  const categories = ['Elektronik', 'Aksesoris', 'Dokumen', 'Lainnya'];
  const statuses = ['Hilang', 'Ditemukan'];

  useEffect(() => {
    (async () => {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      const { status: mediaStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Izin Diperlukan', 'Aplikasi memerlukan izin kamera');
      }
    })();
  }, []);

  const takePhoto = async () => {
    try {
      const result = await ImagePicker.launchCameraAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.5,
        base64: true,
      });

      if (!result.canceled) {
        setFormData({ ...formData, fotoBase64: result.assets[0].base64 });
        setPhotoPreview(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal mengambil foto');
    }
  };

  const pickImage = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ImagePicker.MediaTypeOptions.Images,
        allowsEditing: true,
        quality: 0.5,
        base64: true,
      });

      if (!result.canceled) {
        setFormData({ ...formData, fotoBase64: result.assets[0].base64 });
        setPhotoPreview(result.assets[0].uri);
      }
    } catch (error) {
      Alert.alert('Error', 'Gagal memilih gambar');
    }
  };

  const isFormValid = () => {
    return (
      formData.namaPelapor.trim() !== '' &&
      formData.namaBarang.length >= 3 &&
      formData.lokasi.trim() !== '' &&
      formData.deskripsi.length >= 20
    );
  };

  const handleSubmit = async () => {
    if (!isFormValid()) {
      Alert.alert('Validasi Gagal', 'Pastikan:\n• Nama barang minimal 3 karakter\n• Deskripsi minimal 20 karakter');
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post(API_URL, formData);
      
      if (response.data && response.data.success) {
        Alert.alert(
          'Sukses!',
          'Laporan berhasil disimpan',
          [
            { text: 'OK', onPress: () => navigation.goBack() }
          ]
        );
      } else {
        showError(
          'Gagal Menyimpan',
          response.data?.message || 'Gagal menyimpan laporan',
          null,
          null,
          'error'
        );
      }
    } catch (error) {
      console.error('Error:', error);
      showError(
        'Koneksi Gagal',
        'Gagal menyimpan laporan. Periksa koneksi Anda.',
        error.message,
        null,
        'error'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <ErrorPopupComponent />
      <View style={styles.form}>
        <Text style={styles.label}>Nama Pelapor *</Text>
        <TextInput
          style={styles.input}
          value={formData.namaPelapor}
          onChangeText={(text) => setFormData({ ...formData, namaPelapor: text })}
          placeholder="Masukkan nama Anda"
        />

        <Text style={styles.label}>Nama Barang *</Text>
        <TextInput
          style={styles.input}
          value={formData.namaBarang}
          onChangeText={(text) => setFormData({ ...formData, namaBarang: text })}
          placeholder="Minimal 3 karakter"
        />
        {formData.namaBarang.length > 0 && formData.namaBarang.length < 3 && (
          <Text style={styles.warningText}>Minimal 3 karakter</Text>
        )}

        <Text style={styles.label}>Kategori Barang</Text>
        <View style={styles.pickerContainer}>
          {categories.map((kategori) => (
            <TouchableOpacity
              key={kategori}
              style={[
                styles.pickerOption,
                formData.kategoriBarang === kategori && styles.pickerOptionSelected,
              ]}
              onPress={() => setFormData({ ...formData, kategoriBarang: kategori })}
            >
              <Text style={styles.pickerText}>{kategori}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Lokasi *</Text>
        <TextInput
          style={styles.input}
          value={formData.lokasi}
          onChangeText={(text) => setFormData({ ...formData, lokasi: text })}
          placeholder="Contoh: Gedung A Lt. 2"
        />

        <Text style={styles.label}>Status</Text>
        <View style={styles.pickerContainer}>
          {statuses.map((status) => (
            <TouchableOpacity
              key={status}
              style={[
                styles.pickerOption,
                formData.status === status && (
                  status === 'Hilang' ? styles.statusHilang : styles.statusDitemukan
                ),
              ]}
              onPress={() => setFormData({ ...formData, status: status })}
            >
              <Text style={styles.pickerText}>{status}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Deskripsi * (Minimal 20)</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={formData.deskripsi}
          onChangeText={(text) => {
            setFormData({ ...formData, deskripsi: text });
            setDeskripsiLength(text.length);
          }}
          placeholder="Deskripsikan barang secara detail..."
          multiline
          numberOfLines={4}
        />
        <Text style={[styles.charCount, deskripsiLength < 20 && styles.charCountWarning]}>
          {deskripsiLength}/20 karakter (minimal)
        </Text>

        <Text style={styles.label}>Foto Barang</Text>
        <View style={styles.photoButtons}>
          <ButtonCustom
            title="Ambil Foto"
            onPress={takePhoto}
            variant="secondary"
            icon="camera"
            size="small"
          />
          <ButtonCustom
            title="Pilih dari Galeri"
            onPress={pickImage}
            variant="secondary"
            icon="images"
            size="small"
          />
        </View>

        {photoPreview && (
          <View style={styles.previewContainer}>
            <Image source={{ uri: photoPreview }} style={styles.preview} />
            <TouchableOpacity
              style={styles.removePhoto}
              onPress={() => {
                setFormData({ ...formData, fotoBase64: null });
                setPhotoPreview(null);
              }}
            >
              <Text style={styles.removePhotoText}>Hapus</Text>
            </TouchableOpacity>
          </View>
        )}

        <ButtonCustom
          title={loading ? "Menyimpan..." : "Simpan Laporan"}
          onPress={handleSubmit}
          disabled={!isFormValid() || loading}
          variant="primary"
          loading={loading}
          icon="save"
          size="large"
          fullWidth
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  form: {
    padding: 20,
  },
  label: {
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 8,
    color: '#333',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  textArea: {
    height: 100,
    textAlignVertical: 'top',
  },
  charCount: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  charCountWarning: {
    color: '#FF4444',
  },
  warningText: {
    fontSize: 12,
    color: '#FF4444',
    marginTop: 4,
  },
  pickerContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  pickerOption: {
    backgroundColor: '#F0F0F0',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
  },
  pickerOptionSelected: {
    backgroundColor: '#4CAF50',
  },
  statusHilang: {
    backgroundColor: '#FF4444',
  },
  statusDitemukan: {
    backgroundColor: '#4CAF50',
  },
  pickerText: {
    fontSize: 14,
    color: '#333',
  },
  photoButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  previewContainer: {
    alignItems: 'center',
    marginVertical: 12,
  },
  preview: {
    width: 200,
    height: 200,
    borderRadius: 8,
  },
  removePhoto: {
    marginTop: 8,
    padding: 8,
  },
  removePhotoText: {
    color: '#FF4444',
  },
});