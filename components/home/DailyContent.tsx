import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { router } from 'expo-router';
import { CirclePlay as PlayCircle, BookText, Clock, BookOpen } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { ContentType } from '@/types/content';

interface DailyContentProps {
  content: ContentType;
}

export function DailyContent({ content }: DailyContentProps) {
  const { colors } = useTheme();

   
  const handlePress = () => {
    router.push(`/content/${content.id}`);
  };
  
  const renderContentTypeIcon = () => {
    const iconProps = { size: 16, color: colors.white };
    
    switch (content.type) {
      case 'book':
        return <BookOpen {...iconProps} />;
      case 'podcast':
        return <PlayCircle {...iconProps} />;
      case 'article':
        return <BookText {...iconProps} />;
      default:
        return <BookText {...iconProps} />;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
      onPress={handlePress}
    >
      <Image source={{ uri: content.imageUrl }} style={styles.image} />
      
      <View style={styles.contentContainer}>
        <View style={styles.headerRow}>
          <View style={[styles.typeContainer, { backgroundColor: colors.primary }]}>
            {renderContentTypeIcon()}
            <Text style={[styles.typeText, { color: colors.white }]}>
              {content.type.charAt(0).toUpperCase() + content.type.slice(1)}
            </Text>
          </View>
          
          <View style={styles.timeContainer}>
            <Clock size={14} color={colors.textSecondary} />
            <Text style={[styles.timeText, { color: colors.textSecondary }]}>
              {content.duration} min
            </Text>
          </View>
        </View>
        
        <Text style={[styles.title, { color: colors.text }]}>
          {content.title}
        </Text>
        
        <Text 
          style={[styles.description, { color: colors.textSecondary }]}
          numberOfLines={2}
        >
          {content.description}
        </Text>
        
        <View style={styles.footer}>
          <View style={[styles.progressContainer, { backgroundColor: colors.border }]}>
            <View 
              style={[
                styles.progressBar, 
                { width: `${content.progress ? content.progress * 100 : 0}%`, backgroundColor: colors.primary }
              ]} 
            />
          </View>
          
          <TouchableOpacity 
            style={[styles.button, { backgroundColor: colors.primary }]}
            onPress={handlePress}
          >
            <Text style={[styles.buttonText, { color: colors.white }]}>
              Start Learning
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
  },
  image: {
    width: '100%',
    height: 160,
  },
  contentContainer: {
    padding: 16,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  typeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 16,
  },
  typeText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    marginLeft: 4,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    marginLeft: 4,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 18,
    marginBottom: 8,
  },
  description: {
    fontFamily: 'Inter-Regular',
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    marginTop: 8,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    marginBottom: 16,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  button: {
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
  }
});