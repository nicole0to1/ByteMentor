import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, SafeAreaView, TouchableOpacity } from 'react-native';
import { router } from 'expo-router';
import { Book, Bookmark, Clock, FileText } from 'lucide-react-native';
import { useTheme } from '@/context/ThemeContext';
import { ContentCard } from '@/components/shared/ContentCard';
import { EmptyState } from '@/components/shared/EmptyState';
import { LIBRARY_CONTENT } from '@/data/libraryContent';

type TabType = 'saved' | 'completed' | 'notes' | 'all';

export default function LibraryScreen() {
  const { colors } = useTheme();
  const [activeTab, setActiveTab] = useState<TabType>('saved');

  const getFilteredContent = () => {
    switch (activeTab) {
      case 'saved':
        return LIBRARY_CONTENT.filter(item => item.saved);
      case 'completed':
        return LIBRARY_CONTENT.filter(item => item.completed);
      case 'notes':
        return LIBRARY_CONTENT.filter(item => item.hasNotes);
      default:
        return LIBRARY_CONTENT;
    }
  };

  const renderTabIcon = (type: TabType) => {
    const size = 20;
    const color = activeTab === type ? colors.primary : colors.textSecondary;
    
    switch (type) {
      case 'saved':
        return <Bookmark size={size} color={color} />;
      case 'completed':
        return <Clock size={size} color={color} />;
      case 'notes':
        return <FileText size={size} color={color} />;
      default:
        return <Book size={size} color={color} />;
    }
  };

  const filteredContent = getFilteredContent();
  const isEmpty = filteredContent.length === 0;

  const renderEmptyState = () => {
    let title = 'Your library is empty';
    let message = 'Start exploring content to build your library.';
    
    switch (activeTab) {
      case 'saved':
        title = 'No saved content';
        message = 'Bookmark content to access it quickly later.';
        break;
      case 'completed':
        title = 'No completed content';
        message = 'Your completed content will appear here.';
        break;
      case 'notes':
        title = 'No notes yet';
        message = 'Your notes will appear here when you take them.';
        break;
    }
    
    return <EmptyState title={title} message={message} icon={renderTabIcon(activeTab)} />;
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.header}>
          <Text style={[styles.headerTitle, { color: colors.text }]}>Library</Text>
        </View>
        
        {/* Tabs */}
        <View style={[styles.tabs, { borderBottomColor: colors.border }]}>
          {(['saved', 'completed', 'notes', 'all'] as TabType[]).map((tab) => (
            <TouchableOpacity
              key={tab}
              style={[
                styles.tab,
                activeTab === tab && [styles.activeTab, { borderBottomColor: colors.primary }]
              ]}
              onPress={() => setActiveTab(tab)}
            >
              <View style={styles.tabContent}>
                {renderTabIcon(tab)}
                <Text
                  style={[
                    styles.tabText,
                    { color: activeTab === tab ? colors.primary : colors.textSecondary }
                  ]}
                >
                  {tab.charAt(0).toUpperCase() + tab.slice(1)}
                </Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
        
        {/* Content */}
        <View style={styles.contentContainer}>
          {isEmpty ? (
            renderEmptyState()
          ) : (
            <FlatList
              data={filteredContent}
              keyExtractor={(item) => item.id}
              renderItem={({ item }) => (
                <ContentCard 
                  content={item}
                  progress={item.progress}
                  onPress={() => router.push(`/content/${item.id}`)}
                />
              )}
              showsVerticalScrollIndicator={false}
              contentContainerStyle={styles.contentList}
            />
          )}
        </View>
      </SafeAreaView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  safeArea: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 8,
  },
  headerTitle: {
    fontFamily: 'Inter-Bold',
    fontSize: 28,
  },
  tabs: {
    flexDirection: 'row',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
  },
  tab: {
    flex: 1,
    paddingVertical: 12,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomWidth: 2,
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabText: {
    fontFamily: 'Inter-Medium',
    fontSize: 12,
    marginTop: 4,
  },
  contentContainer: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  contentList: {
    paddingBottom: 24,
  },
});