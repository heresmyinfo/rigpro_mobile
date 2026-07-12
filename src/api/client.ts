import axios from 'axios';
import { Platform } from 'react-native';

// Use localhost for iOS simulator, 10.0.2.2 for Android emulator, or relative for web
const getBaseUrl = () => {
  if (Platform.OS === 'android') return 'http://10.0.2.2:3001';
  // Use the host machine's IP address for physical iOS devices
  if (Platform.OS === 'ios') return 'http://192.168.250.246:3001';
  return 'http://192.168.250.246:3001';
};

export const apiClient = axios.create({
  baseURL: getBaseUrl(),
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  // TODO: Inject token here from secure storage
  return config;
});
