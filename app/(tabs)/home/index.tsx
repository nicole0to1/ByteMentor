import { useState, useRef } from 'react';
import { View, Text, StyleSheet, ScrollView, SafeAreaView, Animated } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { DailyContent } from '@/components/home/DailyContent';
import { StreakTracker } from '@/components/home/StreakTracker';
import { ContentCard } from '@/components/shared/ContentCard';
import { useTheme } from '@/context/ThemeContext';
import { useAuth } from '@/context/AuthContext';
import { useProgress } from '@/context/ProgressContext';
import { DAILY_CONTENT } from '@/data/dailyContent';
import { RECOMMENDED_CONTENT } from '@/data/recommendedContent';

export default function HomeScreen() {
  const { colors } = useTheme();
  const { user } = useAuth();
  const { streak, todayCompleted } = useProgress();
  const scrollY = useRef(new Animated.Value(0)).current;
  const [greeting, setGreeting] = useState(() => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  });

  // Header animation
  const headerOpacity = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  });

  const headerHeight = scrollY.interpolate({
    inputRange: [0, 60],
    outputRange: [0, 60],
    extrapolate: 'clamp',
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      {/* Animated Header */}
      <Animated.View
        style={[
          styles.animatedHeader,
          {
            opacity: headerOpacity,
            height: headerHeight,
            backgroundColor: colors.background,
            borderBottomColor: colors.border,
          },
        ]}
      >
        <SafeAreaView style={styles.safeHeader}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Home</Text>
        </SafeAreaView>
      </Animated.View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
      >
        <SafeAreaView style={styles.safeArea}>
          {/* Welcome Section */}
          <View style={styles.welcomeSection}>
            <Text style={[styles.greeting, { color: colors.text }]}>
              {greeting}, {user?.name || 'there'}
            </Text>
            <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
              Let's grow your skills today
            </Text>
          </View>

          {/* Streak Section */}
          <StreakTracker streak={streak} todayCompleted={todayCompleted} />

          {/* Daily Content */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Today's Learning
            </Text>
            <DailyContent content={DAILY_CONTENT[0]} />
          </View>

          {/* Recommended Section */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Recommended For You
            </Text>
            <View style={styles.cardsContainer}>
              {RECOMMENDED_CONTENT.map((content, index) => (
                <ContentCard key={index} content={content} onPress={() => router.push(`/content/${content.id}`)} />
              ))}
            </View>
          </View>

          {/* Continue Learning */}
          <View style={styles.sectionContainer}>
            <Text style={[styles.sectionTitle, { color: colors.text }]}>
              Continue Learning
            </Text>
            <View style={styles.cardsContainer}>
              {RECOMMENDED_CONTENT.slice(2).map((content, index) => (
                <ContentCard key={index} content={content} progress={0.4} onPress={() => router.push(`/content/${content.id}`)} />
              ))}
            </View>
          </View>
          
          {/* Bottom Padding */}
          <View style={styles.bottomPadding} />
        </SafeAreaView>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  animatedHeader: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    zIndex: 1,
    borderBottomWidth: 1,
  },
  safeHeader: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'flex-end',
    paddingBottom: 8,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
  },
  safeArea: {
    flex: 1,
  },
  welcomeSection: {
    paddingHorizontal: 16,
    paddingTop: 24,
    paddingBottom: 16,
  },
  greeting: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    marginBottom: 4,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
  },
  sectionContainer: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  sectionTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 20,
    marginBottom: 16,
  },
  cardsContainer: {
    marginHorizontal: -8,
  },
  bottomPadding: {
    height: 32,
  },
});