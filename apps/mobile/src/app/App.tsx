import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { LanguageProvider } from '../i18n/LanguageContext';
import RootNavigator from '../navigation';
import { AuthProvider } from '../store/auth/AuthContext';
import { ThemeProvider } from '../theme/ThemeContext';

export default function App() {
  return (
    <AuthProvider>
      <LanguageProvider>
        <ThemeProvider>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <RootNavigator />
          </GestureHandlerRootView>
        </ThemeProvider>
      </LanguageProvider>
    </AuthProvider>
  );
}
