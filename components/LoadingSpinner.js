import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator, Modal } from 'react-native';

const LoadingSpinner = ({ visible = false, message = 'Memuat data...', fullScreen = false }) => {
  if (fullScreen) {
    return (
      <Modal
        animationType="fade"
        transparent={true}
        visible={visible}
        onRequestClose={() => {}}
      >
        <View style={styles.fullScreenOverlay}>
          <View style={styles.container}>
            <ActivityIndicator size="large" color="#4CAF50" />
            <Text style={styles.message}>{message}</Text>
          </View>
        </View>
      </Modal>
    );
  }

  if (!visible) return null;

  return (
    <View style={styles.inlineContainer}>
      <ActivityIndicator size="small" color="#4CAF50" />
      <Text style={styles.inlineMessage}>{message}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreenOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  message: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
  },
  inlineContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  inlineMessage: {
    marginLeft: 10,
    fontSize: 14,
    color: '#666',
  },
});

export default LoadingSpinner;