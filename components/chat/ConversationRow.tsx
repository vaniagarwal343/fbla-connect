import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../ui/Avatar';
import { useTheme } from '../../context/ThemeContext';
import { Conversation } from '../../constants/types';

interface ConversationRowProps {
  conversation: Conversation;
  onPress: () => void;
  showShield?: boolean;
}

export default function ConversationRow({ conversation, onPress, showShield }: ConversationRowProps) {
  const { colors } = useTheme();
  const displayName = conversation.isGroup ? conversation.groupName || 'Group Chat' : conversation.participants[1]?.name || 'Unknown';
  const avatarUri = conversation.isGroup ? undefined : conversation.participants[1]?.avatarUrl;
  const isAdvisor = !conversation.isGroup && conversation.participants[1]?.role === 'advisor';

  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: colors.surface }]} onPress={onPress} activeOpacity={0.6} accessibilityLabel={`Chat with ${displayName}`}>
      <View style={styles.avatarContainer}>
        <Avatar uri={avatarUri} name={displayName} size={48} />
        {conversation.isUnread && <View style={[styles.unreadDot, { backgroundColor: colors.primaryBlue }]} />}
      </View>
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.nameContainer}>
            {conversation.isPinned && <Ionicons name="pin" size={12} color={colors.primaryGold} style={{ marginRight: 4 }} />}
            <Text style={[styles.name, { color: colors.textPrimary }, conversation.isUnread && styles.unreadName]} numberOfLines={1}>{displayName}</Text>
            {isAdvisor && <Text style={[styles.roleTag, { backgroundColor: colors.surfaceElevated, color: colors.primaryBlue }]}>Advisor</Text>}
            {showShield && <Ionicons name="shield-checkmark" size={14} color={colors.primaryGold} style={{ marginLeft: 4 }} />}
          </View>
          <Text style={[styles.time, { color: colors.textMuted }]}>{conversation.lastMessageTime}</Text>
        </View>
        <Text style={[styles.preview, { color: colors.textSecondary }, conversation.isUnread && { color: colors.textPrimary }]} numberOfLines={1}>{conversation.lastMessage}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  avatarContainer: { position: 'relative' },
  unreadDot: { position: 'absolute', top: 0, right: 0, width: 12, height: 12, borderRadius: 6, borderWidth: 2, borderColor: '#0F0F1A' },
  content: { flex: 1, marginLeft: 12 },
  topRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 3 },
  nameContainer: { flexDirection: 'row', alignItems: 'center', flex: 1, marginRight: 8 },
  name: { fontSize: 15, fontWeight: '500' },
  unreadName: { fontWeight: '700' },
  roleTag: { fontSize: 10, fontWeight: '600', paddingHorizontal: 6, paddingVertical: 1, borderRadius: 4, marginLeft: 6, overflow: 'hidden' },
  time: { fontSize: 12 },
  preview: { fontSize: 14 },
});
