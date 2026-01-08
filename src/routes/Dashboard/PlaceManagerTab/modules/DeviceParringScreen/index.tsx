import React, { useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ActivityIndicator,
  Alert,
} from 'react-native';
import { useTuyaBizBundle } from './useTuyaBizBundle';

interface DevicePairingScreenProps {
  homeId?: number; // Pass this from your navigation or state
}

export const DevicePairingScreen = ({}: DevicePairingScreenProps) => {
  const {
    loading,
    error,
    devices,
    wifiInfo,
    openPairingUI,
    openDevicePanel,
    loadHomeDevices,
    checkWiFiConnection,
    clearError,
  } = useTuyaBizBundle();

  const homeId = 151708506;

  useEffect(() => {
    // Load devices and check WiFi when screen loads
    loadHomeDevices(homeId);
    checkWiFiConnection();
  }, [checkWiFiConnection, homeId, loadHomeDevices]);

  const handleAddDevice = async () => {
    try {
      // Check WiFi first
      if (wifiInfo && !wifiInfo.isConnected) {
        Alert.alert('WiFi Required', 'Please connect to WiFi to add devices', [
          { text: 'OK' },
        ]);
        return;
      }

      // Open Tuya's native pairing UI
      await openPairingUI(homeId);

      // Refresh device list after pairing
      // Note: You might want to add a delay or listen to a callback
      setTimeout(() => {
        loadHomeDevices(homeId);
      }, 2000);
    } catch (err) {
      Alert.alert('Error', 'Failed to open pairing UI');
    }
  };

  const handleDevicePress = async (deviceId: string) => {
    try {
      await openDevicePanel(deviceId);
    } catch (err) {
      Alert.alert('Error', 'Failed to open device panel');
    }
  };

  const renderDevice = ({ item }: { item: any }) => (
    <TouchableOpacity
      style={styles.deviceCard}
      onPress={() => handleDevicePress(item.deviceId)}
    >
      <View style={styles.deviceInfo}>
        <Text style={styles.deviceName}>{item.name}</Text>
        <Text style={styles.deviceCategory}>{item.category}</Text>
        <View style={[styles.statusBadge, item.isOnline && styles.onlineBadge]}>
          <Text style={styles.statusText}>
            {item.isOnline ? 'Online' : 'Offline'}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* WiFi Status */}
      {wifiInfo && (
        <View style={styles.wifiCard}>
          <Text style={styles.wifiTitle}>WiFi Status</Text>
          <Text style={styles.wifiText}>
            {wifiInfo.isConnected
              ? `Connected: ${wifiInfo.ssid}`
              : 'Not Connected'}
          </Text>
        </View>
      )}

      {/* Error Message */}
      {error && (
        <View style={styles.errorCard}>
          <Text style={styles.errorText}>{error}</Text>
          <TouchableOpacity onPress={clearError}>
            <Text style={styles.dismissText}>Dismiss</Text>
          </TouchableOpacity>
        </View>
      )}

      {/* Add Device Button */}
      <TouchableOpacity
        style={styles.addButton}
        onPress={handleAddDevice}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.addButtonText}>+ Add Device</Text>
        )}
      </TouchableOpacity>

      {/* Device List */}
      <Text style={styles.sectionTitle}>My Devices ({devices.length})</Text>

      {loading && devices.length === 0 ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#FF5722" />
          <Text style={styles.loadingText}>Loading devices...</Text>
        </View>
      ) : (
        <FlatList
          data={devices}
          keyExtractor={item => item.deviceId}
          renderItem={renderDevice}
          contentContainerStyle={styles.deviceList}
          ListEmptyComponent={
            <View style={styles.emptyContainer}>
              <Text style={styles.emptyText}>No devices found</Text>
              <Text style={styles.emptySubtext}>
                Tap "Add Device" to pair your first device
              </Text>
            </View>
          }
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    padding: 16,
  },
  wifiCard: {
    backgroundColor: '#E3F2FD',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
  },
  wifiTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#1976D2',
    marginBottom: 4,
  },
  wifiText: {
    fontSize: 13,
    color: '#424242',
  },
  errorCard: {
    backgroundColor: '#FFEBEE',
    padding: 12,
    borderRadius: 8,
    marginBottom: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 13,
    color: '#C62828',
    flex: 1,
  },
  dismissText: {
    fontSize: 13,
    color: '#C62828',
    fontWeight: '600',
  },
  addButton: {
    backgroundColor: '#FF5722',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 24,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 12,
  },
  deviceList: {
    paddingBottom: 16,
  },
  deviceCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
  },
  deviceInfo: {
    flex: 1,
  },
  deviceName: {
    fontSize: 16,
    fontWeight: '600',
    color: '#212121',
    marginBottom: 4,
  },
  deviceCategory: {
    fontSize: 13,
    color: '#757575',
    marginBottom: 8,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    backgroundColor: '#BDBDBD',
  },
  onlineBadge: {
    backgroundColor: '#4CAF50',
  },
  statusText: {
    fontSize: 12,
    color: '#FFFFFF',
    fontWeight: '500',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 40,
  },
  loadingText: {
    marginTop: 12,
    fontSize: 14,
    color: '#757575',
  },
  emptyContainer: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#757575',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#9E9E9E',
    textAlign: 'center',
  },
});
