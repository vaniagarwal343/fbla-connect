import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet, Share } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Card from '../ui/Card';
import Avatar from '../ui/Avatar';
import Badge from '../ui/Badge';
import { useTheme } from '../../context/ThemeContext';
import { Post } from '../../constants/types';

interface PostCardProps {
  post: Post;
  onLike: () => void;
  onBookmark: () => void;
}

const roleLabels: Record<string, string> = {
  president: 'Chapter President',
  officer: 'Chapter Officer',
  advisor: 'Chapter Advisor',
  member: 'Member',
};

export default function PostCard({ post, onLike, onBookmark }: PostCardProps) {
  const { colors } = useTheme();

  const handleShare = async () => {
    try {
      await Share.share({ message: `${post.content}\n\n— ${post.author.name}, ${post.author.chapter}\n\nShared via FBLA Connect` });
    } catch {}
  };

  return (
    <Card style={styles.card}>
      <View style={styles.header}>
        <Avatar uri={post.author.avatarUrl} name={post.author.name} size={40} />
        <View style={styles.headerText}>
          <View style={styles.nameRow}>
            <Text style={[styles.authorName, { color: colors.textPrimary }]}>{post.author.name}</Text>
            {post.author.role !== 'member' && (
              <Badge text={roleLabels[post.author.role]} variant={post.author.role === 'advisor' ? 'blue' : 'gold'} />
            )}
          </View>
          <Text style={[styles.timestamp, { color: colors.textMuted }]}>{post.createdAt}</Text>
        </View>
      </View>
      <Text style={[styles.content, { color: colors.textPrimary }]}>{post.content}</Text>
      {post.imageUrl && <Image source={{ uri: post.imageUrl }} style={[styles.postImage, { backgroundColor: colors.surfaceElevated }]} accessibilityLabel="Post image" />}
      <View style={[styles.actions, { borderTopColor: colors.border }]}>
        <View style={styles.leftActions}>
          <TouchableOpacity style={styles.actionButton} onPress={onLike} accessibilityLabel={post.isLiked ? 'Unlike' : 'Like'}>
            <Ionicons name={post.isLiked ? 'heart' : 'heart-outline'} size={22} color={post.isLiked ? colors.error : colors.textMuted} />
            <Text style={[styles.actionCount, { color: colors.textMuted }]}>{post.likes}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} accessibilityLabel="Comments">
            <Ionicons name="chatbubble-outline" size={20} color={colors.textMuted} />
            <Text style={[styles.actionCount, { color: colors.textMuted }]}>{post.comments}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.actionButton} onPress={handleShare} accessibilityLabel="Share">
            <Ionicons name="share-outline" size={20} color={colors.textMuted} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity onPress={onBookmark} accessibilityLabel={post.isBookmarked ? 'Remove bookmark' : 'Bookmark'}>
          <Ionicons name={post.isBookmarked ? 'bookmark' : 'bookmark-outline'} size={22} color={post.isBookmarked ? colors.primaryGold : colors.textMuted} />
        </TouchableOpacity>
      </View>
    </Card>
  );
}

const styles = StyleSheet.create({
  card: { marginHorizontal: 16, marginBottom: 12 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 12 },
  headerText: { marginLeft: 10, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  authorName: { fontSize: 15, fontWeight: '600' },
  timestamp: { fontSize: 12, marginTop: 2 },
  content: { fontSize: 15, lineHeight: 22, marginBottom: 12 },
  postImage: { width: '100%', height: 200, borderRadius: 8, marginBottom: 12 },
  actions: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingTop: 8, borderTopWidth: 1 },
  leftActions: { flexDirection: 'row', alignItems: 'center', gap: 16 },
  actionButton: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  actionCount: { fontSize: 13 },
});
