import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/colors';
import { spacing } from '@/constants/spacing';
import { MessagesSquare, FileText, Users, TrendingUp, LayoutGrid as Layout } from 'lucide-react-native';

type CategoryProps = {
  category: {
    id: string;
    name: string;
    icon: string;
  };
};

export function CategoryPill({ category }: CategoryProps) {
  const getIcon = () => {
    switch (category.icon) {
      case 'MessagesSquare':
        return <MessagesSquare size={16} color={colors.primary[600]} />;
      case 'FileText':
        return <FileText size={16} color={colors.secondary[600]} />;
      case 'Users':
        return <Users size={16} color={colors.accent[600]} />;
      case 'TrendingUp':
        return <TrendingUp size={16} color={colors.success[600]} />;
      case 'Layout':
        return <Layout size={16} color={colors.warning[600]} />;
      default:
        return <FileText size={16} color={colors.primary[600]} />;
    }
  };

  return (
    <TouchableOpacity style={styles.container}>
      <View style={styles.iconContainer}>
        {getIcon()}
      </View>
      <Text style={styles.categoryName}>{category.name}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.white,
    borderRadius: 20,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginRight: spacing.sm,
    shadowColor: colors.neutral[900],
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  },
  iconContainer: {
    marginRight: spacing.xs,
  },
  categoryName: {
    fontFamily: 'Inter-Medium',
    fontSize: 14,
    color: colors.neutral[800],
  },
});