import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';

interface ProfileMenuItemProps {
  icon: React.ReactNode;
  title: string;
  badge?: number;
  onPress: () => void;
}

export function ProfileMenuItem({ icon, title, badge, onPress }: ProfileMenuItemProps) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      style={[styles.container, { borderBottomColor: colors.border }]}
      onPress={onPress}
    >
      <View style={styles.leftSection}>
        {icon}
        <Text style={[styles.title, { color: colors.text }]}>
          {title}
        </Text>
      </View>
      
      <View style={styles.rightSection}>
        {badge !== undefined && (
          <View style={[styles.badgeContainer, { backgroundColor: colors.primary }]}>
            <Text style={[styles.badgeText, { color: colors.white }]}>
              {badge}
            </Text>
          </View>
        )}
        <ChevronRight size={20} color={colors.textSecondary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    borderBottomWidth: 1,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    fontFamily: 'Inter-Medium',
    fontSize: 16,
    marginLeft: 16,
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  badgeContainer: {
    minWidth: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    marginRight: 12,
  },
  badgeText: {
    fontFamily: 'Inter-Bold',
    fontSize: 12,
  }
});