import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '../../components/ui/Text';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';
import { MicrolearnCard } from '../../components/learning/MicrolearnCard';

export default function LibraryScreen() {
  const colorScheme = useColorScheme() || 'light';

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: Colors[colorScheme].background },
      ]}>
      <View style={styles.header}>
        <Text style={styles.title}>Library</Text>
        <Text style={styles.subtitle}>Your saved content</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Book Summaries</Text>
        <MicrolearnCard
          title="Clean Code by Robert C. Martin"
          duration="45 min"
          type="article"
          progress={0.3}
        />
        <MicrolearnCard
          title="Designing Data-Intensive Applications"
          duration="60 min"
          type="article"
          progress={0.1}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Saved Articles</Text>
        <MicrolearnCard
          title="System Design Interview Guide"
          duration="30 min"
          type="article"
          progress={0.5}
        />
        <MicrolearnCard
          title="Leadership Principles"
          duration="25 min"
          type="article"
          progress={0.8}
        />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Audio Content</Text>
        <MicrolearnCard
          title="Tech Career Growth Podcast"
          duration="40 min"
          type="audio"
          progress={0.2}
        />
        <MicrolearnCard
          title="Engineering Management Tips"
          duration="35 min"
          type="audio"
          progress={0.6}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
  },
  section: {
    padding: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    marginBottom: 16,
  },
});