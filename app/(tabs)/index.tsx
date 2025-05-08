import { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Image, Animated } from 'react-native';
import { ChevronRight, BookOpen, Clock, Award, CircleCheck as CheckCircle } from 'lucide-react-native';
import Colors from '../../constants/colors';
import { spacing } from '@/constants/spacing';
import { MicrolearnCard } from '@/components/learning/MicrolearnCard';
import { Header } from '@/components/ui/Header';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { LearningPath } from '@/components/learning/LearningPath';
import { useColorScheme } from 'react-native';

export default function HomeScreen() {
  const scrollY = useRef(new Animated.Value(0)).current;
  const [streak, setStreak] = useState(5); // Mock streak data
  const [progress, setProgress] = useState(0.4); // Mock progress data
  const colorScheme = useColorScheme() || 'light';
  
  const dailyLearnings = [
    {
      id: '1',
      title: 'Technical Interview Strategies',
      duration: '12 min',
      image: 'https://images.pexels.com/photos/3184292/pexels-photo-3184292.jpeg',
      progress: 0,
      type: 'summary'
    },
    {
      id: '2',
      title: 'Effective Code Reviews',
      duration: '8 min',
      image: 'https://images.pexels.com/photos/3182773/pexels-photo-3182773.jpeg',
      progress: 0.3,
      type: 'article'
    },
    {
      id: '3',
      title: 'Navigating Performance Reviews',
      duration: '15 min',
      image: 'https://images.pexels.com/photos/3182812/pexels-photo-3182812.jpeg',
      progress: 0.7,
      type: 'quiz'
    }
  ];

  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  return (
    <ScrollView
      style={[
        styles.container,
        { backgroundColor: Colors[colorScheme].background },
      ]}>
      <View style={styles.header}>
        <Text style={styles.title}>Today's Learning</Text>
        <Text style={styles.subtitle}>Your personalized feed</Text>
      </View>

      <LearningPath />

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Recommended for You</Text>
        <MicrolearnCard
          title="System Design Fundamentals"
          duration="15 min"
          type="video"
          progress={0}
        />
        <MicrolearnCard
          title="Behavioral Interview Tips"
          duration="10 min"
          type="article"
          progress={0}
        />
        <MicrolearnCard
          title="Leadership Skills"
          duration="12 min"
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl * 2,
  },
  welcomeSection: {
    paddingTop: spacing.xxxl,
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.md,
  },
  greeting: {
    fontSize: 16,
    opacity: 0.7,
  },
  userName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: spacing.xs,
  },
  progressCard: {
    backgroundColor: Colors.light.background,
    borderRadius: 16,
    marginHorizontal: spacing.lg,
    padding: spacing.lg,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  progressHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  progressTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.tint,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: 12,
  },
  streakText: {
    fontSize: 12,
    color: '#fff',
    marginLeft: spacing.xs / 2,
  },
  progressContent: {
    marginTop: spacing.sm,
  },
  progressInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  progressLabel: {
    fontSize: 14,
    opacity: 0.7,
  },
  progressPercent: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.tint,
  },
  startButton: {
    backgroundColor: Colors.light.tint,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    alignItems: 'center',
    marginTop: spacing.md,
  },
  startButtonText: {
    fontSize: 16,
    color: '#fff',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: spacing.lg,
    marginTop: spacing.xl,
    marginBottom: spacing.md,
  },
  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  seeAllText: {
    fontSize: 14,
    color: Colors.light.tint,
    marginRight: spacing.xs / 2,
  },
  cardsContainer: {
    paddingLeft: spacing.lg,
    paddingRight: spacing.sm,
  },
  bookCard: {
    width: 180,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    marginRight: spacing.md,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    overflow: 'hidden',
  },
  bookCover: {
    width: '100%',
    height: 120,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  bookInfo: {
    padding: spacing.md,
  },
  bookTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: spacing.xs / 2,
  },
  bookAuthor: {
    fontSize: 12,
    opacity: 0.7,
    marginBottom: spacing.sm,
  },
  bookStats: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statItem: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statText: {
    fontSize: 12,
    opacity: 0.7,
    marginLeft: spacing.xs / 2,
  },
});