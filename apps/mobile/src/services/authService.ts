import { LoginDto, RegisterDto, AuthResponse, AuthUser } from '@kairo/shared';
import { apiService } from './api';

export const authService = {
  async login(credentials: LoginDto): Promise<AuthResponse> {
    return apiService.post<AuthResponse>('/auth/login', credentials);
  },

  async register(userData: RegisterDto): Promise<AuthResponse> {
    return apiService.post<AuthResponse>('/auth/register', userData);
  },

  async getProfile(): Promise<AuthUser> {
    return apiService.get<AuthUser>('/auth/profile');
  },
};
