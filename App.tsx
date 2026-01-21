/**
 * React Native Bitmoji - Avatar Creator App
 *
 * Main entry point with navigation and state management.
 */

import React, { useState, useEffect } from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { View, ActivityIndicator, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import { AppNavigator } from './src/navigation';
import { loadAvatarConfig } from './src/avatar/storage';
import { AvatarConfig } from './src/avatar/types';

// Storage keys
const ONBOARDING_COMPLETE_KEY = '@app/onboarding_complete';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [initialAvatarConfig, setInitialAvatarConfig] = useState<AvatarConfig | undefined>();

  useEffect(() => {
    async function loadAppState() {
      try {
        // Check if user has completed onboarding
        const onboardingComplete = await AsyncStorage.getItem(ONBOARDING_COMPLETE_KEY);
        setHasCompletedOnboarding(onboardingComplete === 'true');

        // Load saved avatar config
        const savedConfig = await loadAvatarConfig('current');
        if (savedConfig) {
          setInitialAvatarConfig(savedConfig);
          // If we have a saved config, consider onboarding complete
          if (!onboardingComplete) {
            await AsyncStorage.setItem(ONBOARDING_COMPLETE_KEY, 'true');
            setHasCompletedOnboarding(true);
          }
        }
      } catch (error) {
        console.warn('Failed to load app state:', error);
      } finally {
        setIsLoading(false);
      }
    }

    loadAppState();
  }, []);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#5e6cd8" />
      </View>
    );
  }

  return (
    <SafeAreaProvider>
      <StatusBar style="auto" />
      <AppNavigator
        hasCompletedOnboarding={hasCompletedOnboarding}
        initialAvatarConfig={initialAvatarConfig}
      />
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff',
  },
});
