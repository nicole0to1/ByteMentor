import { Text as RNText, TextProps as RNTextProps, StyleSheet } from 'react-native';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';

interface TextProps extends RNTextProps {
  variant?: 'default' | 'title' | 'subtitle' | 'caption';
}

export function Text({ style, variant = 'default', ...props }: TextProps) {
  const colorScheme = useColorScheme();
  const color = Colors[colorScheme ?? 'light'].text;

  return (
    <RNText
      style={[
        styles.text,
        variant === 'title' && styles.title,
        variant === 'subtitle' && styles.subtitle,
        variant === 'caption' && styles.caption,
        { color },
        style,
      ]}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  text: {
    fontSize: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
  },
  subtitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  caption: {
    fontSize: 14,
    opacity: 0.7,
  },
}); 