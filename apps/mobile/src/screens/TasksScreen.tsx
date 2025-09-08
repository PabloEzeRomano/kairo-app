import React from 'react';
import { View, Text, StyleSheet, SafeAreaView } from 'react-native';
import { useLanguage } from '../i18n/LanguageContext';

export const TasksScreen: React.FC = () => {
  const { t } = useLanguage();

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>{t('tasks.title')}</Text>
        <Text style={styles.subtitle}>{t('tasks.noTasks')}</Text>
        <Text style={styles.description}>{t('tasks.createFirst')}</Text>
      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
    color: '#333',
  },
  subtitle: {
    fontSize: 18,
    marginBottom: 8,
    color: '#666',
  },
  description: {
    fontSize: 16,
    textAlign: 'center',
    color: '#999',
  },
});
