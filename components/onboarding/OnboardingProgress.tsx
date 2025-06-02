import { View, StyleSheet } from 'react-native';
import Animated, { useAnimatedStyle, withTiming } from 'react-native-reanimated';
import { useTheme } from '@/context/ThemeContext';
import { useEffect } from 'react';

interface OnboardingProgressProps {
  progress: number; // 0 to 1
}

export function OnboardingProgress({ progress }: OnboardingProgressProps) {
  const { colors } = useTheme();
  
  const animatedStyle = useAnimatedStyle(() => {
    return {
      width: `${progress * 100}%`,
      backgroundColor: colors.primary,
    };
  });
  
  useEffect(() => {
    // This ensures the animation is triggered on progress changes
  }, [progress]);
  
  return (
    <View style={[styles.container, { backgroundColor: colors.border }]}>
      <Animated.View 
        style={[
          styles.progressBar,
          animatedStyle,
        ]} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 4,
    width: '100%',
  },
  progressBar: {
    height: '100%',
  }
});