import { View, Text, StyleSheet, Image, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, BookOpen, Clock, Brain } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';

export default function OnboardingScreen() {
  const router = useRouter();
  const colorScheme = useColorScheme() || 'light';
  
  const handleGetStarted = () => {
    router.push('/onboarding/interests');
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: Colors[colorScheme].background }]} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Image 
          source={{ uri: 'https://images.pexels.com/photos/7376/startup-photos.jpg' }} 
          style={styles.headerImage}
          resizeMode="cover"
        />
        <View style={styles.headerOverlay} />
        <View style={styles.logo}>
          <Text style={styles.logoText}>ByteMentor</Text>
        </View>
      </View>
      
      <View style={styles.welcomeSection}>
        <Text style={styles.title}>Welcome to ByteMentor</Text>
        <Text style={styles.subtitle}>Your personal tech career guide</Text>
      </View>
      
      <View style={styles.featuresSection}>
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: colors.primary[50] }]}>
            <Clock size={24} color={colors.primary[600]} />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Bite-sized Learning</Text>
            <Text style={styles.featureDescription}>5–15 minute modules fit into your busy schedule</Text>
          </View>
        </View>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: colors.secondary[50] }]}>
            <BookOpen size={24} color={colors.secondary[600]} />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Expert Content</Text>
            <Text style={styles.featureDescription}>Summaries from top software development books and resources</Text>
          </View>
        </View>
        
        <View style={styles.featureItem}>
          <View style={[styles.featureIcon, { backgroundColor: colors.accent[50] }]}>
            <Brain size={24} color={colors.accent[600]} />
          </View>
          <View style={styles.featureContent}>
            <Text style={styles.featureTitle}>Personalized Path</Text>
            <Text style={styles.featureDescription}>Content tailored to your career goals and interests</Text>
          </View>
        </View>
      </View>
      
      <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
        <Text style={styles.getStartedText}>Get Started</Text>
        <ArrowRight size={20} color={colors.white} />
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.signInButton} onPress={() => router.push('/(tabs)')}>
        <Text style={styles.signInText}>I already have an account</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingBottom: spacing.xl,
  },
  header: {
    height: 280,
    position: 'relative',
  },
  headerImage: {
    width: '100%',
    height: '100%',
  },
  headerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  logo: {
    position: 'absolute',
    top: '40%',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  logoText: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
    color: colors.white,
    textAlign: 'center',
  },
  welcomeSection: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing.lg,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    color: colors.neutral[900],
    marginBottom: spacing.md,
    textAlign: 'center',
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    color: colors.neutral[700],
    textAlign: 'center',
    lineHeight: 24,
  },
  featuresSection: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  featureItem: {
    flexDirection: 'row',
    marginBottom: spacing.lg,
    backgroundColor: colors.white,
    borderRadius: 12,
    padding: spacing.md,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  featureIcon: {
    width: 50,
    height: 50,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: spacing.md,
  },
  featureContent: {
    flex: 1,
    justifyContent: 'center',
  },
  featureTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.neutral[900],
    marginBottom: spacing.xs,
  },
  featureDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.neutral[600],
    lineHeight: 20,
  },
  getStartedButton: {
    backgroundColor: colors.primary[600],
    borderRadius: 12,
    paddingVertical: spacing.md,
    marginHorizontal: spacing.lg,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  getStartedText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    marginRight: spacing.sm,
  },
  signInButton: {
    paddingVertical: spacing.sm,
    marginHorizontal: spacing.lg,
    justifyContent: 'center',
    alignItems: 'center',
  },
  signInText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    color: colors.primary[600],
  },
});