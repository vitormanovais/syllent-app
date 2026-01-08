import { useState, useCallback } from 'react';
import {
  tuyaBizBundleService,
  TuyaDevice,
  TuyaHomeDetail,
  TuyaBizBundleError,
} from '@native-modules/BizBundle';

interface UseTuyaBizBundleReturn {
  // State
  loading: boolean;
  error: string | null;
  devices: TuyaDevice[];
  homeDetail: TuyaHomeDetail | null;
  wifiInfo: {
    isConnected: boolean;
    ssid: string;
  } | null;

  // Methods
  openPairingUI: (homeId: number) => Promise<void>;
  openDevicePanel: (deviceId: string) => Promise<void>;
  loadHomeDevices: (homeId: number) => Promise<void>;
  loadHomeDetail: (homeId: number) => Promise<void>;
  checkWiFiConnection: () => Promise<void>;
  prepareForPairing: (
    homeId: number,
  ) => Promise<{ token: string; ssid: string; isWiFiConnected: boolean }>;
  clearError: () => void;
}

export const useTuyaBizBundle = (): UseTuyaBizBundleReturn => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [devices, setDevices] = useState<TuyaDevice[]>([]);
  const [homeDetail, setHomeDetail] = useState<TuyaHomeDetail | null>(null);
  const [wifiInfo, setWifiInfo] = useState<{
    isConnected: boolean;
    ssid: string;
  } | null>(null);

  const clearError = useCallback(() => {
    setError(null);
  }, []);

  const handleError = useCallback((err: any) => {
    const errorMessage =
      err instanceof TuyaBizBundleError
        ? err.message
        : err?.message || 'An unknown error occurred';
    setError(errorMessage);
    console.error('TuyaBizBundle Error:', err);
  }, []);

  /**
   * Open Tuya's native device pairing UI
   */
  const openPairingUI = useCallback(
    async (homeId: number) => {
      try {
        setLoading(true);
        setError(null);
        await tuyaBizBundleService.getActivatorToken(homeId);
      } catch (err) {
        handleError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleError],
  );

  /**
   * Open device control panel
   */
  const openDevicePanel = useCallback(
    async (deviceId: string) => {
      try {
        setLoading(true);
        setError(null);
        await tuyaBizBundleService.openDevicePanel(deviceId);
      } catch (err) {
        handleError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleError],
  );

  /**
   * Load devices for a home
   */
  const loadHomeDevices = useCallback(
    async (homeId: number) => {
      try {
        setLoading(true);
        setError(null);
        const deviceList = await tuyaBizBundleService.getHomeDevices(homeId);
        setDevices(deviceList);
      } catch (err) {
        handleError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleError],
  );

  /**
   * Load home details
   */
  const loadHomeDetail = useCallback(
    async (homeId: number) => {
      try {
        setLoading(true);
        setError(null);
        const detail = await tuyaBizBundleService.getHomeDetail(homeId);
        setHomeDetail(detail);
      } catch (err) {
        handleError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleError],
  );

  /**
   * Check WiFi connection status
   */
  const checkWiFiConnection = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [isConnected, ssid] = await Promise.all([
        tuyaBizBundleService.isWiFiConnected(),
        tuyaBizBundleService.getCurrentSSID(),
      ]);
      setWifiInfo({ isConnected, ssid });
    } catch (err) {
      handleError(err);
      throw err;
    } finally {
      setLoading(false);
    }
  }, [handleError]);

  /**
   * Prepare for pairing - get token and check WiFi
   */
  const prepareForPairing = useCallback(
    async (homeId: number) => {
      try {
        setLoading(true);
        setError(null);
        const result = await tuyaBizBundleService.prepareForPairing(homeId);
        setWifiInfo({
          isConnected: result.isWiFiConnected,
          ssid: result.ssid,
        });
        return result;
      } catch (err) {
        handleError(err);
        throw err;
      } finally {
        setLoading(false);
      }
    },
    [handleError],
  );

  return {
    // State
    loading,
    error,
    devices,
    homeDetail,
    wifiInfo,

    // Methods
    openPairingUI,
    openDevicePanel,
    loadHomeDevices,
    loadHomeDetail,
    checkWiFiConnection,
    prepareForPairing,
    clearError,
  };
};
