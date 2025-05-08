import { StyleSheet, View } from 'react-native';
import { Text } from '../ui/Text';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';

export function LearningPath() {
  const colorScheme = useColorScheme() || 'light';
  const backgroundColor = Colors[colorScheme].background;
  const borderColor = Colors[colorScheme].tabIconDefault;

  return (
    <View style={[styles.container, { backgroundColor, borderColor }]}>
      <Text style={styles.title}>Your Learning Path</Text>
      <View style={styles.pathContainer}>
        <View style={styles.pathItem}>
          <View style={[styles.dot, { backgroundColor: Colors[colorScheme].tint }]} />
          <Text style={styles.pathText}>System Design Basics</Text>
        </View>
        <View style={styles.pathItem}>
          <View style={[styles.dot, { backgroundColor: Colors[colorScheme].tint }]} />
          <Text style={styles.pathText}>Advanced Architecture</Text>
        </View>
        <View style={styles.pathItem}>
          <View style={[styles.dot, { backgroundColor: Colors[colorScheme].tabIconDefault }]} />
          <Text style={[styles.pathText, styles.lockedText]}>Cloud Patterns</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  title: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
  },
  pathContainer: {
    gap: 12,
  },
  pathItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  pathText: {
    fontSize: 16,
  },
  lockedText: {
    opacity: 0.5,
  },
});