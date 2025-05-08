import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, ArrowLeft, Check } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';
import { Text } from '../../components/ui/Text';

export default function InterestsScreen() {
  const router = useRouter();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const colorScheme = useColorScheme() || 'light';
  
  const interests = [
    { id: '1', name: 'Technical Interviews', icon: 'code' },
    { id: '2', name: 'System Design', icon: 'layout' },
    { id: '3', name: 'Career Growth', icon: 'trending-up' },
    { id: '4', name: 'Leadership', icon: 'users' },
    { id: '5', name: 'Best Practices', icon: 'check-circle' },
    { id: '6', name: 'Soft Skills', icon: 'message-circle' },
    { id: '7', name: 'Performance Reviews', icon: 'clipboard' },
    { id: '8', name: 'Algorithms', icon: 'code' },
    { id: '9', name: 'DevOps', icon: 'server' },
    { id: '10', name: 'Frontend', icon: 'layout' },
    { id: '11', name: 'Backend', icon: 'database' },
    { id: '12', name: 'Mobile Development', icon: 'smartphone' },
  ];
  
  const toggleInterest = (id: string) => {
    if (selectedInterests.includes(id)) {
      setSelectedInterests(selectedInterests.filter(item => item !== id));
    } else {
      setSelectedInterests([...selectedInterests, id]);
    }
  };
  
  const handleNext = () => {
    router.push('/onboarding/goals');
  };
  
  const handleBack = () => {
    router.back();
  };

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <ArrowLeft size={24} color={colors.neutral[800]} />
        </TouchableOpacity>
        <Text style={styles.progressText}>Step 1 of 2</Text>
      </View>
      
      <View style={styles.titleContainer}>
        <Text style={styles.title}>What interests you?</Text>
        <Text style={styles.subtitle}>Select topics you want to learn about</Text>
      </View>
      
      <ScrollView style={styles.interestsContainer} contentContainerStyle={styles.interestsContent}>
        {interests.map((interest) => (
          <TouchableOpacity
            key={interest.id}
            style={[
              styles.interestItem,
              selectedInterests.includes(interest.id) && styles.selectedInterest
            ]}
            onPress={() => toggleInterest(interest.id)}
          >
            <Text 
              style={[
                styles.interestText,
                selectedInterests.includes(interest.id) && styles.selectedInterestText
              ]}
            >
              {interest.name}
            </Text>
            {selectedInterests.includes(interest.id) && (
              <Check size={18} color={colors.primary[600]} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.nextButton,
            selectedInterests.length === 0 && styles.disabledButton
          ]}
          onPress={handleNext}
          disabled={selectedInterests.length === 0}
        >
          <Text style={styles.nextButtonText}>Continue</Text>
          <ArrowRight size={20} color={colors.white} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xxxl,
    paddingBottom: spacing.md,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: colors.white,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  progressText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.neutral[500],
  },
  titleContainer: {
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    opacity: 0.7,
    textAlign: 'center',
  },
  interestsContainer: {
    flex: 1,
  },
  interestsContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  interestItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: colors.white,
    borderRadius: 12,
    paddingVertical: spacing.sm,
    paddingHorizontal: spacing.md,
    marginRight: spacing.sm,
    marginBottom: spacing.sm,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  selectedInterest: {
    backgroundColor: colors.primary[50],
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  interestText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.neutral[800],
    marginRight: spacing.sm,
  },
  selectedInterestText: {
    color: colors.primary[800],
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  nextButton: {
    backgroundColor: colors.primary[600],
    borderRadius: 12,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  nextButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    marginRight: spacing.sm,
  },
  disabledButton: {
    backgroundColor: colors.neutral[300],
  },
});