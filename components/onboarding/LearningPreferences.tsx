import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Clock, Minus, Plus } from 'lucide-react-native';

interface LearningPreferencesProps {
  learningTime: number;
  onLearningTimeChange: (time: number) => void;
}

export function LearningPreferences({ learningTime, onLearningTimeChange }: LearningPreferencesProps) {
  const { colors } = useTheme();
  
  const decreaseTime = () => {
    if (learningTime > 5) {
      onLearningTimeChange(learningTime - 5);
    }
  };
  
  const increaseTime = () => {
    if (learningTime < 60) {
      onLearningTimeChange(learningTime + 5);
    }
  };
  
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        Daily Learning Goal
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        How much time would you like to spend learning each day?
      </Text>
      
      <View style={[styles.timeCard, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
        <View style={styles.timeHeader}>
          <Clock size={24} color={colors.primary} />
          <Text style={[styles.timeHeaderText, { color: colors.text }]}>
            Minutes Per Day
          </Text>
        </View>
        
        <View style={styles.timeControls}>
          <TouchableOpacity
            style={[
              styles.timeButton,
              { 
                backgroundColor: learningTime > 5 ? colors.backgroundLight : colors.border,
                opacity: learningTime > 5 ? 1 : 0.5
              }
            ]}
            onPress={decreaseTime}
            disabled={learningTime <= 5}
          >
            <Minus size={24} color={learningTime > 5 ? colors.text : colors.textSecondary} />
          </TouchableOpacity>
          
          <View style={styles.timeValueContainer}>
            <Text style={[styles.timeValue, { color: colors.text }]}>
              {learningTime}
            </Text>
            <Text style={[styles.timeUnit, { color: colors.textSecondary }]}>
              min
            </Text>
          </View>
          
          <TouchableOpacity
            style={[
              styles.timeButton,
              { 
                backgroundColor: learningTime < 60 ? colors.backgroundLight : colors.border,
                opacity: learningTime < 60 ? 1 : 0.5
              }
            ]}
            onPress={increaseTime}
            disabled={learningTime >= 60}
          >
            <Plus size={24} color={learningTime < 60 ? colors.text : colors.textSecondary} />
          </TouchableOpacity>
        </View>
      </View>
      
      <View style={styles.recommendationContainer}>
        <Text style={[styles.recommendationTitle, { color: colors.text }]}>
          Recommended:
        </Text>
        <Text style={[styles.recommendationText, { color: colors.textSecondary }]}>
          15-20 minutes per day helps build consistent habits without overwhelming your schedule.
        </Text>
      </View>
      
      <View style={[styles.timeSummary, { backgroundColor: colors.primaryLight, borderColor: colors.primary }]}>
        <Text style={[styles.timeSummaryText, { color: colors.text }]}>
          With {learningTime} minutes per day, you'll spend about {Math.round(learningTime * 7 / 60 * 10) / 10} hours learning each week.
        </Text>
      </View>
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
  timeCard: {
    borderRadius: 16,
    padding: 20,
    marginBottom: 24,
    borderWidth: 1,
  },
  timeHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 20,
  },
  timeHeaderText: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginLeft: 12,
  },
  timeControls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  timeButton: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timeValueContainer: {
    alignItems: 'center',
  },
  timeValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 32,
  },
  timeUnit: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  recommendationContainer: {
    marginBottom: 24,
  },
  recommendationTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    marginBottom: 8,
  },
  recommendationText: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 20,
  },
  timeSummary: {
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
  },
  timeSummaryText: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    lineHeight: 20,
  },
});