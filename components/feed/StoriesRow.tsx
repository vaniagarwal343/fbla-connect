import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../ui/Avatar';
import { useTheme } from '../../context/ThemeContext';

const stories = [
  { id: 's0', label: 'Your Story', avatar: 'https://picsum.photos/seed/reyansh/200', isAdd: true, viewed: true },
  { id: 's1', label: 'Regionals', avatar: 'https://picsum.photos/seed/regionals/200', isAdd: false, viewed: false },
  { id: 's2', label: 'State', avatar: 'https://picsum.photos/seed/state-conf/200', isAdd: false, viewed: false },
  { id: 's3', label: 'Nationals', avatar: 'https://picsum.photos/seed/nationals/200', isAdd: false, viewed: true },
  { id: 's4', label: 'FLC', avatar: 'https://picsum.photos/seed/flc/200', isAdd: false, viewed: false },
  { id: 's5', label: 'NLC', avatar: 'https://picsum.photos/seed/nlc/200', isAdd: false, viewed: true },
];

export default function StoriesRow() {
  const { colors } = useTheme();
  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.container}>
      {stories.map((story) => (
        <TouchableOpacity key={story.id} style={styles.storyItem} activeOpacity={0.7} accessibilityLabel={story.label}>
          <View style={[styles.avatarRing, { borderColor: !story.viewed && !story.isAdd ? colors.primaryGold : colors.border }]}>
            <Avatar uri={story.avatar} name={story.label} size={52} />
            {story.isAdd && (
              <View style={[styles.addBadge, { backgroundColor: colors.primaryBlue }]}>
                <Ionicons name="add" size={14} color="#FFFFFF" />
              </View>
            )}
          </View>
          <Text style={[styles.label, { color: colors.textSecondary }]} numberOfLines={1}>{story.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { paddingHorizontal: 16, paddingVertical: 12, gap: 14 },
  storyItem: { alignItems: 'center', width: 64 },
  avatarRing: { width: 58, height: 58, borderRadius: 29, borderWidth: 2, alignItems: 'center', justifyContent: 'center' },
  addBadge: { position: 'absolute', bottom: 0, right: 0, width: 20, height: 20, borderRadius: 10, alignItems: 'center', justifyContent: 'center', borderWidth: 2, borderColor: '#0F0F1A' },
  label: { marginTop: 4, fontSize: 11, textAlign: 'center' },
});
