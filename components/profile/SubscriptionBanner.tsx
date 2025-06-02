import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { Zap } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { router } from 'expo-router';

export function SubscriptionBanner() {
  const { colors } = useTheme();
  
  const handleUpgradePress = () => {
    router.push('/profile/subscription');
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.primaryLight, borderColor: colors.primary }]}>
      <View style={styles.textContainer}>
        <View style={styles.header}>
          <Zap size={20} color={colors.primary} />
          <Text style={[styles.title, { color: colors.primary }]}>
            Upgrade to Premium
          </Text>
        </View>
        <Text style={[styles.description, { color: colors.text }]}>
          Unlock unlimited summaries, audio versions, and personalized learning paths.
        </Text>
      </View>
      
      <TouchableOpacity 
        style={[styles.button, { backgroundColor: colors.primary }]}
        onPress={handleUpgradePress}
      >
        <Text style={[styles.buttonText, { color: colors.white }]}>
          Upgrade
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  textContainer: {
    marginBottom: 16,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginLeft: 8,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 20,
  },
  button: {
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 14,
  }
});