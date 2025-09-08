import { api } from './api';

export interface User {
  id: string;
  email: string;
  name?: string;
  isPremium: boolean;
}

export interface AuthResponse {
  accessToken: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  name?: string;
}

export const authService = {
  /**
   * Login with email and password
   */
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await api.auth.login(credentials.email, credentials.password);
    return response.data;
  },

  /**
   * Register a new user
   */
  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const response = await api.auth.register(
      credentials.name || '',
      credentials.email,
      credentials.password
    );
    return response.data;
  },

  /**
   * Get current user profile
   */
  async me(): Promise<User> {
    const response = await api.auth.profile();
    return response.data;
  },
};