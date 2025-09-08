import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLanguage } from '../../i18n/LanguageContext';
import { useAuth } from '../../store/auth/AuthContext';
import { useTheme } from '../../theme/ThemeContext';

export default function HomeScreen() {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const { user, signOut } = useAuth();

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
      gap: 16,
    },
    card: {
      backgroundColor: theme.colors.card,
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      shadowColor: '#000',
      shadowOffset: {
        width: 0,
        height: 2,
      },
      shadowOpacity: 0.1,
      shadowRadius: 4,
      elevation: 3,
    },
    cardTitle: {
      fontSize: theme.typography.h3.fontSize,
      fontWeight: theme.typography.h3.fontWeight,
      color: theme.colors.text,
      marginBottom: 4,
    },
    cardSubtitle: {
      fontSize: theme.typography.caption.fontSize,
      color: theme.colors.textSecondary,
      marginBottom: theme.spacing.md,
    },
    cardButton: {
      backgroundColor: theme.colors.primary,
      paddingVertical: theme.spacing.sm,
      paddingHorizontal: theme.spacing.md,
      borderRadius: theme.borderRadius.md,
      alignSelf: 'flex-start',
    },
    cardButtonText: {
      color: '#ffffff',
      fontSize: theme.typography.caption.fontSize,
      fontWeight: '600',
    },
    demoCard: {
      backgroundColor: theme.colors.info + '20',
      borderRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      borderLeftWidth: 4,
      borderLeftColor: theme.colors.info,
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
    logoutButton: {
      backgroundColor: theme.colors.error,
      paddingVertical: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      borderRadius: theme.borderRadius.md,
      alignItems: 'center',
      marginTop: theme.spacing.lg,
    },
    logoutButtonText: {
      color: '#FFFFFF',
      fontSize: theme.typography.body.fontSize,
      fontWeight: '600',
    },
  });

  return (
    <SafeAreaView style={dynamicStyles.container}>
      <StatusBar barStyle={theme.colors.background === '#000000' ? 'light-content' : 'dark-content'} backgroundColor={theme.colors.background} />

      <ScrollView style={dynamicStyles.scrollView}>
        <View style={dynamicStyles.header}>
          <Text style={dynamicStyles.title}>{t('home.welcome')}</Text>
          <Text style={dynamicStyles.subtitle}>{user?.email}</Text>
          <Text style={dynamicStyles.subtitle}>{t('app.tagline')}</Text>
        </View>

        <View style={dynamicStyles.content}>
          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.cardTitle}>{t('home.tasks')}</Text>
            <Text style={dynamicStyles.cardSubtitle}>3 completed, 2 remaining</Text>
            <TouchableOpacity style={dynamicStyles.cardButton}>
              <Text style={dynamicStyles.cardButtonText}>View All Tasks</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.cardTitle}>{t('home.focus')}</Text>
            <Text style={dynamicStyles.cardSubtitle}>2 sessions completed today</Text>
            <TouchableOpacity style={dynamicStyles.cardButton}>
              <Text style={dynamicStyles.cardButtonText}>Start Focus Session</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.cardTitle}>{t('home.habits')}</Text>
            <Text style={dynamicStyles.cardSubtitle}>Keep up your 7-day streak!</Text>
            <TouchableOpacity style={dynamicStyles.cardButton}>
              <Text style={dynamicStyles.cardButtonText}>View Habits</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.card}>
            <Text style={dynamicStyles.cardTitle}>{t('home.rewards')}</Text>
            <Text style={dynamicStyles.cardSubtitle}>
              {t('home.earnedPoints')}
            </Text>
            <TouchableOpacity style={dynamicStyles.cardButton}>
              <Text style={dynamicStyles.cardButtonText}>{t('home.viewRewards')}</Text>
            </TouchableOpacity>
          </View>

          <View style={dynamicStyles.demoCard}>
            <Text style={dynamicStyles.demoTitle}>🎉 Navigation Demo</Text>
            <Text style={dynamicStyles.demoText}>
              You're now in the Home tab! The navigation is working correctly.
              Try switching to the Settings tab using the bottom navigation.
            </Text>
          </View>

          <TouchableOpacity style={dynamicStyles.logoutButton} onPress={signOut}>
            <Text style={dynamicStyles.logoutButtonText}>Log Out</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

