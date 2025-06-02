import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Flame } from 'lucide-react-native';

interface StreakTrackerProps {
  streak: number;
  todayCompleted: boolean;
}

export function StreakTracker({ streak, todayCompleted }: StreakTrackerProps) {
  const { colors } = useTheme();
  
  // Get the days of the week
  const daysOfWeek = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  
  // Get the current day index (0-6, where 0 is Monday)
  const today = new Date().getDay();
  // Convert to our format (0 is Monday in our array)
  const todayIndex = today === 0 ? 6 : today - 1;
  
  return (
    <View style={[styles.container, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}>
      <View style={styles.streakContainer}>
        <View style={[styles.streakIconContainer, { backgroundColor: colors.primary }]}>
          <Flame size={20} color={colors.white} />
        </View>
        <View>
          <Text style={[styles.streakLabel, { color: colors.textSecondary }]}>
            Current Streak
          </Text>
          <Text style={[styles.streakValue, { color: colors.text }]}>
            {streak} {streak === 1 ? 'day' : 'days'}
          </Text>
        </View>
      </View>
      
      <View style={styles.weekContainer}>
        {daysOfWeek.map((day, index) => {
          // Determine if this day is in the past, today, or future
          const isPast = index < todayIndex;
          const isToday = index === todayIndex;
          const isFuture = index > todayIndex;
          
          // Determine if this day was completed (for past days and possibly today)
          const isCompleted = isPast || (isToday && todayCompleted);
          
          // Get color and icon based on the day's status
          let dayColor;
          if (isCompleted) {
            dayColor = colors.success;
          } else if (isToday) {
            dayColor = colors.warning;
          } else {
            dayColor = colors.border;
          }
          
          return (
            <View key={index} style={styles.dayContainer}>
              <Text style={[styles.dayLabel, { color: colors.textSecondary }]}>
                {day}
              </Text>
              <View 
                style={[
                  styles.dayIndicator, 
                  { 
                    backgroundColor: isCompleted ? dayColor : 'transparent',
                    borderColor: dayColor
                  }
                ]}
              />
            </View>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    padding: 16,
    borderRadius: 16,
    borderWidth: 1,
  },
  streakContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  streakIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  streakLabel: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
  },
  streakValue: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
  },
  weekContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  dayContainer: {
    alignItems: 'center',
  },
  dayLabel: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    marginBottom: 8,
  },
  dayIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    borderWidth: 2,
  },
});