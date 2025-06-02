import { createContext, useContext, ReactNode } from 'react';
import { useColorScheme } from 'react-native';

type ThemeColors = {
  primary: string;
  primaryLight: string;
  secondary: string;
  secondaryLight: string;
  success: string;
  successLight: string;
  warning: string;
  warningLight: string;
  error: string;
  errorLight: string;
  info: string;
  infoLight: string;
  background: string;
  backgroundLight: string;
  cardBackground: string;
  text: string;
  textSecondary: string;
  border: string;
  white: string;
  black: string;
};

type ThemeContextType = {
  colors: ThemeColors;
};

// Define color palette
const lightColors: ThemeColors = {
  primary: '#4F46E5',
  primaryLight: '#EEF2FF',
  secondary: '#7C3AED',
  secondaryLight: '#F5F3FF',
  success: '#10B981',
  successLight: '#ECFDF5',
  warning: '#F59E0B',
  warningLight: '#FFFBEB',
  error: '#EF4444',
  errorLight: '#FEF2F2',
  info: '#3B82F6',
  infoLight: '#EFF6FF',
  background: '#FFFFFF',
  backgroundLight: '#F9FAFB',
  cardBackground: '#FFFFFF',
  text: '#1F2937',
  textSecondary: '#6B7280',
  border: '#E5E7EB',
  white: '#FFFFFF',
  black: '#000000',
};

const darkColors: ThemeColors = {
  primary: '#6366F1',
  primaryLight: '#312E81',
  secondary: '#8B5CF6',
  secondaryLight: '#4C1D95',
  success: '#34D399',
  successLight: '#065F46',
  warning: '#FBBF24',
  warningLight: '#78350F',
  error: '#F87171',
  errorLight: '#7F1D1D',
  info: '#60A5FA',
  infoLight: '#1E3A8A',
  background: '#111827',
  backgroundLight: '#1F2937',
  cardBackground: '#1F2937',
  text: '#F9FAFB',
  textSecondary: '#9CA3AF',
  border: '#374151',
  white: '#FFFFFF',
  black: '#000000',
};

const ThemeContext = createContext<ThemeContextType>({
  colors: lightColors,
});

export function ThemeProvider({ children }: { children: ReactNode }) {
  const colorScheme = useColorScheme();
  const colors = colorScheme === 'dark' ? darkColors : lightColors;
  
  return (
    <ThemeContext.Provider value={{ colors }}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);