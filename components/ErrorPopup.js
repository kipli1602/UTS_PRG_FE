import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  Modal,
  TouchableOpacity,
  TouchableWithoutFeedback,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ButtonCustom from './ButtonCustom';

const ErrorPopup = ({
  visible,
  onClose,
  title = 'Error',
  message = 'Terjadi kesalahan. Silakan coba lagi.',
  error = null,
  onRetry = null,
  type = 'error', // error, warning, info, success
}) => {
  const getIcon = () => {
    switch (type) {
      case 'error':
        return 'alert-circle';
      case 'warning':
        return 'warning';
      case 'info':
        return 'information-circle';
      case 'success':
        return 'checkmark-circle';
      default:
        return 'alert-circle';
    }
  };

  const getColor = () => {
    switch (type) {
      case 'error':
        return '#FF4444';
      case 'warning':
        return '#FF8800';
      case 'info':
        return '#2196F3';
      case 'success':
        return '#4CAF50';
      default:
        return '#FF4444';
    }
  };

  return (
    <Modal
      animationType="fade"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <TouchableWithoutFeedback onPress={onClose}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.container}>
              <View style={[styles.iconContainer, { backgroundColor: getColor() }]}>
                <Ionicons name={getIcon()} size={40} color="white" />
              </View>
              
              <Text style={styles.title}>{title}</Text>
              <Text style={styles.message}>{message}</Text>
              
              {error && (
                <View style={styles.errorDetails}>
                  <Text style={styles.errorLabel}>Detail Error:</Text>
                  <Text style={styles.errorText}>{error}</Text>
                </View>
              )}
              
              <View style={styles.buttons}>
                <ButtonCustom
                  title="Tutup"
                  onPress={onClose}
                  variant="secondary"
                  size="small"
                />
                {onRetry && (
                  <ButtonCustom
                    title="Coba Lagi"
                    onPress={() => {
                      onClose();
                      onRetry();
                    }}
                    variant="primary"
                    size="small"
                  />
                )}
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

export default ErrorPopup;

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    backgroundColor: 'white',
    borderRadius: 16,
    padding: 24,
    width: '85%',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  iconContainer: {
    width: 70,
    height: 70,
    borderRadius: 35,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  message: {
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
    lineHeight: 20,
  },
  errorDetails: {
    backgroundColor: '#FFF3F3',
    padding: 12,
    borderRadius: 8,
    marginBottom: 20,
    width: '100%',
  },
  errorLabel: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#FF4444',
    marginBottom: 4,
  },
  errorText: {
    fontSize: 11,
    color: '#666',
    fontFamily: 'monospace',
  },
  buttons: {
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
  },
});

// Hook untuk menggunakan error popup
export const useErrorPopup = () => {
  const [visible, setVisible] = React.useState(false);
  const [errorConfig, setErrorConfig] = React.useState({
    title: 'Error',
    message: 'Terjadi kesalahan',
    error: null,
    type: 'error',
    onRetry: null,
  });

  const showError = (title, message, error = null, onRetry = null, type = 'error') => {
    setErrorConfig({ title, message, error, onRetry, type });
    setVisible(true);
  };

  const hideError = () => {
    setVisible(false);
  };

  const ErrorPopupComponent = () => (
    <ErrorPopup
      visible={visible}
      onClose={hideError}
      title={errorConfig.title}
      message={errorConfig.message}
      error={errorConfig.error}
      onRetry={errorConfig.onRetry}
      type={errorConfig.type}
    />
  );

  return { showError, hideError, ErrorPopupComponent };
};