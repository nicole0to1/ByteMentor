import { useEffect } from 'react';
import { Redirect } from 'expo-router';
import * as SplashScreen from 'expo-splash-screen';
import { useAuth } from '@/context/AuthContext';

// Prevent the splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

export default function Index() {
  const { isAuthenticated, isOnboardingCompleted } = useAuth();

  useEffect(() => {
    // Hide the splash screen when this component mounts
    SplashScreen.hideAsync();
  }, []);

  // If user is authenticated and completed onboarding, go to tabs
  if (isAuthenticated && isOnboardingCompleted) {
    return <Redirect href="/home" />;
  }

  // If user is authenticated but hasn't completed onboarding, go to onboarding
  if (isAuthenticated && !isOnboardingCompleted) {
    return <Redirect href="/onboarding" />;
  }

  // Otherwise, go to login
  return <Redirect href="/(auth)/login" />;
}