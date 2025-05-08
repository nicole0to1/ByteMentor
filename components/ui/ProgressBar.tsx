import { View, StyleSheet } from 'react-native';
import { colors } from '@/constants/colors';

type ProgressBarProps = {
  progress: number; // 0 to 1
  height?: number;
  color?: string;
  backgroundColor?: string;
};

export function ProgressBar({
  progress,
  height = 6,
  color = colors.primary[500],
  backgroundColor = colors.neutral[200],
}: ProgressBarProps) {
  
  const clampedProgress = Math.min(Math.max(progress, 0), 1);
  
  return (
    <View style={[styles.container, { height, backgroundColor }]}>
      <View 
        style={[
          styles.progressFill, 
          { 
            width: `${clampedProgress * 100}%`,
            backgroundColor: color 
          }
        ]} 
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
});