import { useState } from 'react';
import { View, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { ArrowRight, ArrowLeft, Clock, Award } from 'lucide-react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';
import { Text } from '../../components/ui/Text';

export default function GoalsScreen() {
  const router = useRouter();
  const [selectedTimeGoal, setSelectedTimeGoal] = useState<string | null>(null);
  const [selectedDaysGoal, setSelectedDaysGoal] = useState<string | null>(null);
  const colorScheme = useColorScheme() || 'light';
  
  const timeGoals = [
    { id: '1', value: '5 minutes', displayText: '5 minutes daily' },
    { id: '2', value: '10 minutes', displayText: '10 minutes daily' },
    { id: '3', value: '15 minutes', displayText: '15 minutes daily' },
    { id: '4', value: '30 minutes', displayText: '30 minutes daily' },
  ];
  
  const daysGoals = [
    { id: '1', value: 'weekdays', displayText: 'Weekdays only' },
    { id: '2', value: 'everyday', displayText: 'Every day' },
    { id: '3', value: 'custom', displayText: 'Custom schedule' },
  ];
  
  const handleBack = () => {
    router.back();
  };
  
  const handleFinish = () => {
    router.replace('/(tabs)');
  };

  return (
    <View style={[styles.container, { backgroundColor: Colors[colorScheme].background }]}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={handleBack}>
          <ArrowLeft size={24} color={colors.neutral[800]} />
        </TouchableOpacity>
        <Text style={styles.progressText}>Step 2 of 2</Text>
      </View>
      
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.content}>
        <View style={styles.titleContainer}>
          <Text style={styles.title}>What are your goals?</Text>
          <Text style={styles.subtitle}>Help us personalize your learning journey</Text>
        </View>
        
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Clock size={20} color={colors.primary[600]} />
            <Text style={styles.sectionTitle}>Time per session</Text>
          </View>
          
          <View style={styles.optionsContainer}>
            {timeGoals.map((goal) => (
              <TouchableOpacity
                key={goal.id}
                style={[
                  styles.optionButton,
                  selectedTimeGoal === goal.id && styles.selectedOption
                ]}
                onPress={() => setSelectedTimeGoal(goal.id)}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedTimeGoal === goal.id && styles.selectedOptionText
                  ]}
                >
                  {goal.displayText}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Award size={20} color={colors.secondary[600]} />
            <Text style={styles.sectionTitle}>Learning frequency</Text>
          </View>
          
          <View style={styles.optionsContainer}>
            {daysGoals.map((goal) => (
              <TouchableOpacity
                key={goal.id}
                style={[
                  styles.optionButton,
                  selectedDaysGoal === goal.id && styles.selectedOption
                ]}
                onPress={() => setSelectedDaysGoal(goal.id)}
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedDaysGoal === goal.id && styles.selectedOptionText
                  ]}
                >
                  {goal.displayText}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
        
        <View style={styles.reminderSection}>
          <Text style={styles.reminderTitle}>Don't worry!</Text>
          <Text style={styles.reminderText}>
            These settings can be changed anytime from your profile. We'll send you gentle reminders to help you stay on track.
          </Text>
        </View>
      </ScrollView>
      
      <View style={styles.footer}>
        <TouchableOpacity 
          style={[
            styles.finishButton,
            (!selectedTimeGoal || !selectedDaysGoal) && styles.disabledButton
          ]}
          onPress={handleFinish}
          disabled={!selectedTimeGoal || !selectedDaysGoal}
        >
          <Text style={styles.finishButtonText}>Start Learning</Text>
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
  scrollView: {
    flex: 1,
  },
  content: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
  },
  titleContainer: {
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
  section: {
    marginBottom: spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 18,
    color: colors.neutral[900],
    marginLeft: spacing.sm,
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  optionButton: {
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
  selectedOption: {
    backgroundColor: colors.primary[50],
    borderWidth: 1,
    borderColor: colors.primary[200],
  },
  optionText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.neutral[800],
  },
  selectedOptionText: {
    color: colors.primary[800],
  },
  reminderSection: {
    backgroundColor: colors.info[50],
    borderRadius: 12,
    padding: spacing.md,
    marginTop: spacing.md,
  },
  reminderTitle: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.info[800],
    marginBottom: spacing.xs,
  },
  reminderText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    color: colors.info[700],
    lineHeight: 20,
  },
  footer: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing.xl,
    paddingTop: spacing.md,
    backgroundColor: colors.background,
    borderTopWidth: 1,
    borderTopColor: colors.neutral[200],
  },
  finishButton: {
    backgroundColor: colors.primary[600],
    borderRadius: 12,
    paddingVertical: spacing.md,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  finishButtonText: {
    fontFamily: 'Inter-SemiBold',
    fontSize: 16,
    color: colors.white,
    marginRight: spacing.sm,
  },
  disabledButton: {
    backgroundColor: colors.neutral[300],
  },
});