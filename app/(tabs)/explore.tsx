import { StyleSheet, ScrollView, View } from 'react-native';
import { Text } from '../../components/ui/Text';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';
import { MicrolearnCard } from '../../components/learning/MicrolearnCard';

export default function ExploreScreen() {
  const colorScheme = useColorScheme() || 'light';

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: Colors[colorScheme].background },
      ]}>
      <View style={styles.header}>
        <Text style={styles.title}>Explore</Text>
        <Text style={styles.subtitle}>Discover new topics</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Categories</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoriesContainer}>
          {['System Design', 'Interview Prep', 'Leadership', 'Career Growth'].map((category) => (
            <View
              key={category}
              style={[
                styles.categoryPill,
                { backgroundColor: Colors[colorScheme].tint },
              ]}>
              <Text style={styles.categoryText}>{category}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Trending</Text>
        <MicrolearnCard
          title="Microservices Architecture"
          duration="20 min"
          type="video"
          progress={0}
        />
        <MicrolearnCard
          title="Behavioral Interview Mastery"
          duration="15 min"
          type="article"
          progress={0}
        />
        <MicrolearnCard
          title="Tech Leadership 101"
          duration="25 min"
          type="audio"
          progress={0}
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
  categoriesContainer: {
    marginHorizontal: -20,
    paddingHorizontal: 20,
  },
  categoryPill: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 12,
  },
  categoryText: {
    color: '#fff',
    fontWeight: '500',
  },
});