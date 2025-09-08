import axios, { AxiosInstance, AxiosResponse } from 'axios';
import Constants from 'expo-constants';
import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

function getDefaultBaseURL() {
  if (__DEV__) {
    console.log('getDefaultBaseURL', Platform.OS);
    return Platform.OS === 'android'
      ? 'http://10.0.2.2:3000'
      : 'http://localhost:3000';
  }
  return 'https://api.kairo.example'; // placeholder
}

const API_URL =
  process.env.EXPO_PUBLIC_API_URL ??
  (Constants.expoConfig as any)?.extra?.EXPO_PUBLIC_API_URL ??
  getDefaultBaseURL();

console.log('[API] baseURL =', API_URL);

// Create axios instance
const apiClient: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token from SecureStore
apiClient.interceptors.request.use(
  async (config) => {
    try {
      const token = await SecureStore.getItemAsync('kairo.token');
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
    } catch (error) {
      console.error('Error reading token from SecureStore:', error);
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response: AxiosResponse) => {
    return response;
  },
  (error) => {
    // Handle common errors
    if (error.response?.status === 401) {
      // TODO: Handle unauthorized - redirect to login
      console.log('Unauthorized access - redirect to login');
    } else if (error.response?.status === 403) {
      // TODO: Handle forbidden - show premium upgrade
      console.log('Forbidden access - premium required');
    } else if (error.response?.status >= 500) {
      // TODO: Handle server errors
      console.log('Server error:', error.response?.data);
    }

    return Promise.reject(error);
  }
);

// API endpoints
export const api = {
  // Auth endpoints
  auth: {
    login: (email: string, password: string) => {
      console.log('login', {email, password, apiClient});
      return apiClient.post('/auth/login', { email, password });
    },
    register: (name: string, email: string, password: string) =>
      apiClient.post('/auth/register', { name, email, password }),
    profile: () => apiClient.get('/auth/profile'),
  },

  // Tasks endpoints
  tasks: {
    list: (params?: { date?: string; completed?: boolean }) =>
      apiClient.get('/tasks', { params }),
    create: (task: {
      title: string;
      description?: string;
      priority?: string;
      dueDate?: string;
    }) => apiClient.post('/tasks', task),
    update: (
      id: string,
      task: Partial<{
        title: string;
        description: string;
        priority: string;
        dueDate: string;
      }>
    ) => apiClient.patch(`/tasks/${id}`, task),
    toggle: (id: string, completed: boolean) =>
      apiClient.patch(`/tasks/${id}/toggle`, { completed }),
    delete: (id: string) => apiClient.delete(`/tasks/${id}`),
  },

  // Habits endpoints
  habits: {
    list: () => apiClient.get('/habits'),
    create: (habit: {
      title: string;
      description?: string;
      frequency: string;
      timesPerWeek?: number;
    }) => apiClient.post('/habits', habit),
    update: (
      id: string,
      habit: Partial<{
        title: string;
        description: string;
        frequency: string;
        timesPerWeek: number;
      }>
    ) => apiClient.patch(`/habits/${id}`, habit),
    delete: (id: string) => apiClient.delete(`/habits/${id}`),
    log: (id: string, date?: string) =>
      apiClient.post(`/habits/${id}/log`, { date }),
    logs: (id: string, params?: { from?: string; to?: string }) =>
      apiClient.get(`/habits/${id}/logs`, { params }),
    streak: (id: string) => apiClient.get(`/habits/${id}/streak`),
    weekProgress: (id: string, weekStart?: string) =>
      apiClient.get(`/habits/${id}/progress-week`, { params: { weekStart } }),
  },

  // Focus sessions endpoints
  focusSessions: {
    list: (params?: { from?: string; to?: string }) =>
      apiClient.get('/focus-sessions', { params }),
    start: (taskId?: string, notes?: string) =>
      apiClient.post('/focus-sessions/start', { taskId, notes }),
    stop: (sessionId: string) =>
      apiClient.post('/focus-sessions/stop', { sessionId }),
  },

  // Focus plans endpoints
  focusPlans: {
    list: (params?: { from?: string; to?: string }) =>
      apiClient.get('/focus-plans/upcoming', { params }),
    create: (plan: {
      taskId?: string;
      startAt: string;
      durationSec: number;
      note?: string;
    }) => apiClient.post('/focus-plans', plan),
    delete: (id: string) => apiClient.delete(`/focus-plans/${id}`),
    activate: (id: string) => apiClient.post(`/focus-plans/${id}/activate`),
  },

  // Rewards endpoints
  rewards: {
    list: () => apiClient.get('/rewards'),
    create: (reward: { title: string; points: number; meta?: any }) =>
      apiClient.post('/rewards', reward),
  },

  // Analytics endpoints (premium only)
  analytics: {
    overview: (params?: { from?: string; to?: string }) =>
      apiClient.get('/analytics/overview', { params }),
  },
};

export default apiClient;
