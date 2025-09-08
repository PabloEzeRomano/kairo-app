import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAuth } from '../../store/auth/AuthContext';
import { useTheme } from '../../theme/ThemeContext';

export default function SettingsScreen() {
  const { theme, isDark, toggle: toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const { user, signOut } = useAuth();
  const [notificationsEnabled, setNotificationsEnabled] = React.useState(true);

  const dynamicStyles = StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scrollView: {
      flex: 1,
    },
    header: {
      padding: theme.spacing.lg,
      paddingTop: 20,
      backgroundColor: theme.colors.card,
      borderBottomLeftRadius: 24,
      borderBottomRightRadius: 24,
      marginBottom: 24,
    },
    title: {
      fontSize: theme.typography.h1.fontSize,
      fontWeight: theme.typography.h1.fontWeight,
      color: theme.colors.text,
      marginBottom: theme.spacing.xs,
    },
    subtitle: {
      fontSize: theme.typography.body.fontSize,
      color: theme.colors.textSecondary,
    },
    content: {
      padding: theme.spacing.lg,
    },
    section: {
      marginBottom: theme.spacing.xl,
    },
    sectionTitle: {
      fontSize: theme.typography.h3.fontSize,
      fontWeight: theme.typography.h3.fontWeight,
      color: theme.colors.text,
      marginBottom: theme.spacing.md,
    },
    settingItem: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.md,
      marginBottom: theme.spacing.sm,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    settingLabel: {
      fontSize: theme.typography.body.fontSize,
      color: theme.colors.text,
    },
    settingValue: {
      fontSize: theme.typography.body.fontSize,
      color: theme.colors.textSecondary,
    },
    logoutButton: {
      backgroundColor: theme.colors.error,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      marginTop: theme.spacing.lg,
    },
    logoutText: {
      color: '#FFFFFF',
      fontSize: theme.typography.body.fontSize,
      fontWeight: '600',
    },
    demoCard: {
      backgroundColor: theme.colors.info + '20',
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.info,
      marginBottom: theme.spacing.lg,
    },
    demoTitle: {
      fontSize: theme.typography.body.fontSize,
      fontWeight: 'bold',
      color: theme.colors.info,
      marginBottom: theme.spacing.xs,
    },
    demoText: {
      fontSize: theme.typography.caption.fontSize,
      color: theme.colors.info,
      lineHeight: 20,
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <StatusBar barStyle={theme.colors.background === '#000000' ? 'light-content' : 'dark-content'} backgroundColor={theme.colors.background} />

      <ScrollView style={dynamicStyles.scrollView}>
        <View style={dynamicStyles.header}>
          <Text style={dynamicStyles.title}>{t('settings.title')}</Text>
          <Text style={dynamicStyles.subtitle}>{user?.email}</Text>
          <Text style={dynamicStyles.subtitle}>Customize your Kairo experience</Text>
        </View>

        <View style={dynamicStyles.content}>
          <View style={dynamicStyles.section}>
            <Text style={dynamicStyles.sectionTitle}>{t('settings.account')}</Text>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.profile')}</Text>
              <Text style={dynamicStyles.settingValue}>Edit</Text>
            </TouchableOpacity>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>Subscription</Text>
              <Text style={dynamicStyles.settingValue}>Free Plan</Text>
            </TouchableOpacity>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>Security</Text>
              <Text style={dynamicStyles.settingValue}>Change Password</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.section}>
            <Text style={dynamicStyles.sectionTitle}>{t('settings.preferences')}</Text>

            <View style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.notifications')}</Text>
              <Switch
                value={notificationsEnabled}
                onValueChange={setNotificationsEnabled}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={notificationsEnabled ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.theme')}</Text>
              <Switch
                value={isDark}
                onValueChange={toggleTheme}
                trackColor={{ false: theme.colors.border, true: theme.colors.primary }}
                thumbColor={isDark ? '#ffffff' : '#f4f3f4'}
              />
            </View>

            <View style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.language')}</Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                <TouchableOpacity
                  onPress={() => setLanguage('en')}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 16,
                    backgroundColor: language === 'en' ? theme.colors.primary : theme.colors.surface,
                  }}
                >
                  <Text style={{
                    color: language === 'en' ? '#FFFFFF' : theme.colors.text,
                    fontSize: 12,
                  }}>
                    {t('settings.language.en')}
                  </Text>
                </TouchableOpacity>
                <TouchableOpacity
                  onPress={() => setLanguage('es')}
                  style={{
                    paddingHorizontal: 12,
                    paddingVertical: 4,
                    borderRadius: 16,
                    backgroundColor: language === 'es' ? theme.colors.primary : theme.colors.surface,
                  }}
                >
                  <Text style={{
                    color: language === 'es' ? '#FFFFFF' : theme.colors.text,
                    fontSize: 12,
                  }}>
                    {t('settings.language.es')}
                  </Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>

          <View style={dynamicStyles.section}>
            <Text style={dynamicStyles.sectionTitle}>{t('settings.support')}</Text>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.helpCenter')}</Text>
              <Text style={dynamicStyles.settingValue}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>Contact Us</Text>
              <Text style={dynamicStyles.settingValue}>›</Text>
            </TouchableOpacity>

            <TouchableOpacity style={dynamicStyles.settingItem}>
              <Text style={dynamicStyles.settingLabel}>{t('settings.about')}</Text>
              <Text style={dynamicStyles.settingValue}>v1.0.0</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.demoCard}>
            <Text style={dynamicStyles.demoTitle}>{t('settings.demoTitle')}</Text>
            <Text style={dynamicStyles.demoText}>
              {t('settings.demoText')}
            </Text>
          </View>

          <TouchableOpacity style={dynamicStyles.logoutButton} onPress={signOut}>
            <Text style={dynamicStyles.logoutText}>{t('settings.logout')}</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}