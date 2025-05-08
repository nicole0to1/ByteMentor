import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { FileText, CirclePlay as PlayCircle, BookOpen, Video, Headphones } from 'lucide-react-native';
import { useColorScheme } from 'react-native';
import Colors from '../../constants/colors';

type Props = {
  title: string;
  duration: string;
  type: 'video' | 'article' | 'audio' | 'summary' | 'quiz';
  progress: number;
  onPress?: () => void;
};

export function MicrolearnCard({ title, duration, type, progress, onPress }: Props) {
  const colorScheme = useColorScheme() || 'light';
  const backgroundColor = Colors[colorScheme].background;
  const borderColor = Colors[colorScheme].tabIconDefault;

  const getIcon = () => {
    switch (type) {
      case 'video':
        return <Video size={20} color={Colors[colorScheme].tint} />;
      case 'article':
        return <FileText size={20} color={Colors[colorScheme].tint} />;
      case 'audio':
        return <Headphones size={20} color={Colors[colorScheme].tint} />;
      case 'summary':
        return <BookOpen size={20} color={Colors[colorScheme].tint} />;
      case 'quiz':
        return <PlayCircle size={20} color={Colors[colorScheme].tint} />;
      default:
        return <FileText size={20} color={Colors[colorScheme].tint} />;
    }
  };

  return (
    <TouchableOpacity
      style={[styles.container, { backgroundColor, borderColor }]}
      onPress={onPress}>
      <View style={styles.header}>
        {getIcon()}
        <Text style={styles.duration}>{duration}</Text>
      </View>
      <Text style={styles.title}>{title}</Text>
      {progress > 0 && (
        <View style={styles.progressContainer}>
          <View style={[styles.progressBar, { width: `${progress * 100}%` }]} />
        </View>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 180,
    backgroundColor: Colors.light.background,
    borderRadius: 12,
    overflow: 'hidden',
    marginRight: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    padding: 16,
    borderWidth: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  duration: {
    marginLeft: 8,
    fontSize: 14,
    opacity: 0.7,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 12,
  },
  progressContainer: {
    height: 4,
    backgroundColor: 'rgba(0,0,0,0.1)',
    borderRadius: 2,
  },
  progressBar: {
    height: '100%',
    backgroundColor: Colors.light.tint,
    borderRadius: 2,
  },
});