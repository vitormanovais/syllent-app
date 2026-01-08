import { NativeModules } from 'react-native';

interface TuyaBizBundleModuleType {
  getActivatorToken(homeId: number): Promise<string>;
  openDevicePairingUI(homeId: number): Promise<string>;
  openDevicePanel(deviceId: string): Promise<string>;
  getHomeDevices(homeId: number): Promise<TuyaDevice[]>;
  getHomeDetail(homeId: number): Promise<TuyaHomeDetail>;
  isWiFiConnected(): Promise<boolean>;
  getCurrentSSID(): Promise<string>;
}

export interface TuyaDevice {
  deviceId: string;
  name: string;
  iconUrl: string;
  isOnline: boolean;
  productId: string;
  category: string;
}

export interface TuyaRoom {
  roomId: number;
  name: string;
}

export interface TuyaHomeDetail {
  homeId: number;
  name: string;
  latitude: number;
  longitude: number;
  geoName: string;
  rooms: TuyaRoom[];
  deviceCount: number;
}

const { TuyaBizBundleModule } = NativeModules;

if (!TuyaBizBundleModule) {
  throw new Error(
    'TuyaBizBundleModule is not available. Make sure the native module is properly linked.',
  );
}

class TuyaBizBundleError extends Error {
  constructor(
    message: string,
    public code?: string,
    public originalError?: Error,
  ) {
    super(message);
    this.name = 'TuyaBizBundleError';
  }
}

/**
 * Service for Tuya BizBundle operations
 * Provides pre-built UI screens for device pairing and control
 */
class TuyaBizBundleService {
  private module: TuyaBizBundleModuleType = TuyaBizBundleModule;

  /**
   * Get activation token for device pairing
   * Required before starting any pairing process
   */
  async getActivatorToken(homeId: number): Promise<string> {
    try {
      if (!homeId || homeId <= 0) {
        throw new TuyaBizBundleError('Invalid homeId', 'VALIDATION_ERROR');
      }
      return await this.module.getActivatorToken(homeId);
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to get activator token: ${error.message}`,
        error.code || 'GET_TOKEN_ERROR',
        error,
      );
    }
  }

  /**
   * Open Tuya's native device pairing UI
   * Shows pre-built screens for WiFi, Bluetooth, and QR code pairing
   */
  async openDevicePairingUI(homeId: number): Promise<void> {
    try {
      if (!homeId || homeId <= 0) {
        throw new TuyaBizBundleError('Invalid homeId', 'VALIDATION_ERROR');
      }
      await this.module.openDevicePairingUI(homeId);
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to open pairing UI: ${error.message}`,
        error.code || 'OPEN_UI_ERROR',
        error,
      );
    }
  }

  /**
   * Open device control panel
   * Shows Tuya's pre-built control UI for the device
   */
  async openDevicePanel(deviceId: string): Promise<void> {
    try {
      if (!deviceId || deviceId.trim() === '') {
        throw new TuyaBizBundleError('Invalid deviceId', 'VALIDATION_ERROR');
      }
      await this.module.openDevicePanel(deviceId);
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to open device panel: ${error.message}`,
        error.code || 'OPEN_PANEL_ERROR',
        error,
      );
    }
  }

  /**
   * Get list of devices in a home
   */
  async getHomeDevices(homeId: number): Promise<TuyaDevice[]> {
    try {
      if (!homeId || homeId <= 0) {
        throw new TuyaBizBundleError('Invalid homeId', 'VALIDATION_ERROR');
      }
      return await this.module.getHomeDevices(homeId);
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to get home devices: ${error.message}`,
        error.code || 'GET_DEVICES_ERROR',
        error,
      );
    }
  }

  /**
   * Get detailed home information including rooms and device count
   */
  async getHomeDetail(homeId: number): Promise<TuyaHomeDetail> {
    try {
      if (!homeId || homeId <= 0) {
        throw new TuyaBizBundleError('Invalid homeId', 'VALIDATION_ERROR');
      }
      return await this.module.getHomeDetail(homeId);
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to get home detail: ${error.message}`,
        error.code || 'GET_HOME_ERROR',
        error,
      );
    }
  }

  /**
   * Check if device is connected to WiFi
   */
  async isWiFiConnected(): Promise<boolean> {
    try {
      return await this.module.isWiFiConnected();
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to check WiFi: ${error.message}`,
        error.code || 'WIFI_CHECK_ERROR',
        error,
      );
    }
  }

  /**
   * Get current WiFi network SSID
   */
  async getCurrentSSID(): Promise<string> {
    try {
      return await this.module.getCurrentSSID();
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to get SSID: ${error.message}`,
        error.code || 'GET_SSID_ERROR',
        error,
      );
    }
  }

  /**
   * Prepare for device pairing
   * Checks WiFi and gets activation token
   */
  async prepareForPairing(homeId: number): Promise<{
    token: string;
    ssid: string;
    isWiFiConnected: boolean;
  }> {
    try {
      const [token, ssid, isWiFiConnected] = await Promise.all([
        this.getActivatorToken(homeId),
        this.getCurrentSSID(),
        this.isWiFiConnected(),
      ]);

      return { token, ssid, isWiFiConnected };
    } catch (error: any) {
      throw new TuyaBizBundleError(
        `Failed to prepare for pairing: ${error.message}`,
        error.code || 'PREPARE_ERROR',
        error,
      );
    }
  }
}

export const tuyaBizBundleService = new TuyaBizBundleService();
export { TuyaBizBundleError };
