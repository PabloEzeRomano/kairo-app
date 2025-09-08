import * as SecureStore from 'expo-secure-store';
import React, { createContext, useContext, useEffect, useState } from 'react';
import { Alert } from 'react-native';
import {
  authService,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '../../services/auth';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signIn: (credentials: LoginCredentials) => Promise<void>;
  signUp: (credentials: RegisterCredentials) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const TOKEN_KEY = 'kairo.token';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  // Bootstrap: Check for existing token on app start
  useEffect(() => {
    bootstrapAuth();
  }, []);

  const bootstrapAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync(TOKEN_KEY);
      if (token) {
        // Token exists, verify it by fetching user profile
        const userData = await authService.me();
        setUser(userData);
      }
    } catch (error) {
      console.error('Bootstrap auth error:', error);
      // If token is invalid, remove it
      await SecureStore.deleteItemAsync(TOKEN_KEY);
    } finally {
      setLoading(false);
    }
  };

  const signIn = async (credentials: LoginCredentials) => {
    try {
      setLoading(true);
      const { accessToken, user: userData } =
        await authService.login(credentials);

      // Save token to SecureStore
      await SecureStore.setItemAsync(TOKEN_KEY, accessToken);

      // Set user in state
      setUser(userData);
    } catch (error: any) {
      console.error('Sign in error:', { error }, error.response?.data?.message);
      const errorMessage =
        error.response?.data?.message || 'Login failed. Please try again.';
      Alert.alert('Error', errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signUp = async (credentials: RegisterCredentials) => {
    try {
      setLoading(true);
      const { accessToken, user: userData } =
        await authService.register(credentials);

      // Save token to SecureStore
      await SecureStore.setItemAsync(TOKEN_KEY, accessToken);

      // Set user in state
      setUser(userData);
    } catch (error: any) {
      console.error('Sign up error:', error);
      const errorMessage =
        error.response?.data?.message ||
        'Registration failed. Please try again.';
      Alert.alert('Error', errorMessage);
      throw error;
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      setLoading(true);

      // Remove token from SecureStore
      await SecureStore.deleteItemAsync(TOKEN_KEY);

      // Clear user from state
      setUser(null);
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signIn, signUp, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
