import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';
import { useTheme } from '@/context/ThemeContext';
import { Video as LucideIcon } from 'lucide-react-native';

interface CategoryButtonProps {
  title: string;
  icon: LucideIcon;
  isSelected: boolean;
  onPress: () => void;
}

export function CategoryButton({ title, icon: Icon, isSelected, onPress }: CategoryButtonProps) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      style={[
        styles.container,
        { 
          backgroundColor: isSelected ? colors.primaryLight : colors.cardBackground,
          borderColor: isSelected ? colors.primary : colors.border
        }
      ]}
      onPress={onPress}
    >
      <View 
        style={[
          styles.iconContainer, 
          { backgroundColor: isSelected ? colors.primary : colors.backgroundLight }
        ]}
      >
        <Icon size={16} color={isSelected ? colors.white : colors.textSecondary} />
      </View>
      <Text 
        style={[
          styles.title, 
          { color: isSelected ? colors.primary : colors.text }
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
  },
  iconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 8,
  },
  title: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
  }
});