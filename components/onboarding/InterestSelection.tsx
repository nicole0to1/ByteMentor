import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { INTERESTS } from '@/data/interests';

interface InterestSelectionProps {
  selectedInterests: string[];
  onInterestsChange: (interests: string[]) => void;
}

export function InterestSelection({ selectedInterests, onInterestsChange }: InterestSelectionProps) {
  const { colors } = useTheme();
  
  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      onInterestsChange(selectedInterests.filter(i => i !== interest));
    } else {
      onInterestsChange([...selectedInterests, interest]);
    }
  };
  
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        What are you interested in?
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
        Select topics you'd like to focus on in your learning
      </Text>
      
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.interestsGrid}>
          {INTERESTS.map((interest, index) => {
            const isSelected = selectedInterests.includes(interest.name);
            return (
              <TouchableOpacity
                key={index}
                style={[
                  styles.interestItem,
                  { 
                    backgroundColor: isSelected ? colors.primaryLight : colors.cardBackground,
                    borderColor: isSelected ? colors.primary : colors.border
                  }
                ]}
                onPress={() => toggleInterest(interest.name)}
              >
                <Text 
                  style={[
                    styles.interestText, 
                    { color: isSelected ? colors.primary : colors.text }
                  ]}
                >
                  {interest.name}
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
  interestsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -4,
  },
  interestItem: {
    width: '48%',
    margin: '1%',
    borderRadius: 12,
    padding: 16,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 80,
  },
  interestText: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    textAlign: 'center',
  }
});