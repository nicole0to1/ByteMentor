import { View, Text, StyleSheet, TouchableOpacity, Image } from 'react-native';
import { Clock, Bookmark } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { ContentType } from '@/types/content';

interface ContentCardProps {
  content: ContentType;
  progress?: number;
  onPress: () => void;
}

export function ContentCard({ content, progress, onPress }: ContentCardProps) {
  const { colors } = useTheme();
  
  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor: colors.cardBackground, borderColor: colors.border }]}
      onPress={onPress}
    >
      <Image source={{ uri: content.imageUrl }} style={styles.image} />
      
      <View style={styles.tagRow}>
        {content.categories.slice(0, 2).map((category, index) => (
          <View 
            key={index}
            style={[styles.tagContainer, { backgroundColor: colors.backgroundLight }]}
          >
            <Text style={[styles.tagText, { color: colors.textSecondary }]}>
              {category}
            </Text>
          </View>
        ))}
        
        <View style={styles.timeContainer}>
          <Clock size={12} color={colors.textSecondary} />
          <Text style={[styles.timeText, { color: colors.textSecondary }]}>
            {content.duration} min
          </Text>
        </View>
      </View>
      
      <Text style={[styles.title, { color: colors.text }]}>
        {content.title}
      </Text>
      
      <View style={styles.footer}>
        {progress !== undefined && (
          <View style={styles.progressSection}>
            <View style={[styles.progressContainer, { backgroundColor: colors.border }]}>
              <View 
                style={[
                  styles.progressBar, 
                  { width: `${progress * 100}%`, backgroundColor: colors.primary }
                ]} 
              />
            </View>
            <Text style={[styles.progressText, { color: colors.textSecondary }]}>
              {Math.round(progress * 100)}% complete
            </Text>
          </View>
        )}
        
        <TouchableOpacity style={styles.bookmarkButton}>
          <Bookmark 
            size={18} 
            color={content.saved ? colors.primary : colors.textSecondary}
            fill={content.saved ? colors.primary : 'transparent'}
          />
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    marginHorizontal: 8,
    marginBottom: 16,
  },
  image: {
    width: '100%',
    height: 120,
  },
  tagRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    marginTop: 12,
    paddingHorizontal: 12,
  },
  tagContainer: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    marginRight: 8,
  },
  tagText: {
    fontFamily: 'Inter-Medium',
    fontSize: 10,
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  timeText: {
    fontFamily: 'Inter-Regular',
    fontSize: 12,
    marginLeft: 4,
  },
  title: {
    fontFamily: 'Inter-Bold',
    fontSize: 16,
    marginTop: 8,
    paddingHorizontal: 12,
    marginBottom: 12,
  },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
    paddingBottom: 12,
  },
  progressSection: {
    flex: 1,
    marginRight: 12,
  },
  progressContainer: {
    height: 4,
    borderRadius: 2,
    marginBottom: 4,
  },
  progressBar: {
    height: '100%',
    borderRadius: 2,
  },
  progressText: {
    fontFamily: 'Inter-Regular',
    fontSize: 10,
  },
  bookmarkButton: {
    padding: 4,
  }
});