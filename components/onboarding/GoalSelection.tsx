import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { CAREER_GOALS } from '@/data/careerGoals';

interface GoalSelectionProps {
  selectedGoals: string[];
  onGoalsChange: (goals: string[]) => void;
}

export function GoalSelection({ selectedGoals, onGoalsChange }: GoalSelectionProps) {
  const { colors } = useTheme();
  
  const toggleGoal = (goal: string) => {
    if (selectedGoals.includes(goal)) {
      onGoalsChange(selectedGoals.filter(g => g !== goal));
    } else {
      onGoalsChange([...selectedGoals, goal]);
    }
  };
  
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        What are your career goals?
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Select goals to help us tailor your learning journey
      </Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.goalsContainer}>
          {CAREER_GOALS.map((goal, index) => {
            const isSelected = selectedGoals.includes(goal.name);
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.goalItem,
                  { 
                    backgroundColor: isSelected ? colors.primaryLight : colors.cardBackground,
                    borderColor: isSelected ? colors.primary : colors.border
                  }
                ]}
                onPress={() => toggleGoal(goal.name)}
              >
                <Text 
                  style={[
                    styles.goalTitle, 
                    { color: isSelected ? colors.primary : colors.text }
                  ]}
                >
                  {goal.name}
                </Text>
                <Text 
                  style={[
                    styles.goalDescription, 
                    { color: isSelected ? colors.primary : colors.textSecondary }
                  ]}
                >
                  {goal.description}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 24,
    marginBottom: 8,
  },
  subtitle: {
    fontFamily: 'Inter-Regular',
    fontSize: 16,
    marginBottom: 32,
  },
  goalsContainer: {
    marginBottom: 24,
  },
  goalItem: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },
  goalTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    marginBottom: 4,
  },
  goalDescription: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 20,
  }
});