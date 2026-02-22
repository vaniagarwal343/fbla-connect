import React, { useState, useRef } from 'react';
import { View, Text, FlatList, TextInput, TouchableOpacity, StyleSheet, KeyboardAvoidingView, Platform } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useData } from '../../../context/DataContext';
import MessageBubble from '../../../components/chat/MessageBubble';
import Avatar from '../../../components/ui/Avatar';

export default function ChatDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { conversations, markConversationRead } = useData();
  const [messageText, setMessageText] = useState('');
  const flatListRef = useRef<FlatList>(null);
  const conversation = conversations.find((c) => c.id === id);
  const [localMessages, setLocalMessages] = useState(conversation?.messages || []);

  React.useEffect(() => {
    if (conversation) {
      markConversationRead(conversation.id);
      setLocalMessages(conversation.messages);
    }
  }, [id]);

  if (!conversation) {
    return <View style={[styles.container, styles.centered, { backgroundColor: colors.background, paddingTop: insets.top }]}><Text style={{ color: colors.textSecondary }}>Conversation not found</Text></View>;
  }

  const displayName = conversation.isGroup ? conversation.groupName || 'Group Chat' : conversation.participants[1]?.name || 'Unknown';
  const avatarUri = conversation.isGroup ? undefined : conversation.participants[1]?.avatarUrl;

  const handleSend = () => {
    if (!messageText.trim()) return;
    setLocalMessages((prev) => [...prev, { id: `m_${Date.now()}`, senderId: 'u1', text: messageText.trim(), timestamp: 'Just now', isMe: true }]);
    setMessageText('');
    setTimeout(() => flatListRef.current?.scrollToEnd({ animated: true }), 100);
  };

  return (
    <KeyboardAvoidingView style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}><Ionicons name="chevron-back" size={24} color={colors.primaryBlue} /></TouchableOpacity>
        <Avatar uri={avatarUri} name={displayName} size={36} />
        <View style={styles.headerInfo}>
          <View style={styles.nameRow}>
            <Text style={[styles.headerName, { color: colors.textPrimary }]} numberOfLines={1}>{displayName}</Text>
            {isAdmin && <Ionicons name="shield-checkmark" size={14} color={colors.primaryGold} />}
          </View>
          <Text style={[styles.headerStatus, { color: colors.success }]}>Active now</Text>
        </View>
      </View>

      {conversation.isGroup && isAdmin && (
        <View style={[styles.monitoredBar, { backgroundColor: colors.surfaceElevated, borderBottomColor: colors.border }]}>
          <Ionicons name="eye-outline" size={14} color={colors.textMuted} />
          <Text style={[styles.monitoredText, { color: colors.textMuted }]}>Monitored</Text>
        </View>
      )}

      <FlatList ref={flatListRef} data={localMessages} keyExtractor={(item) => item.id} renderItem={({ item }) => <MessageBubble message={item} />} contentContainerStyle={styles.messagesList} showsVerticalScrollIndicator={false} onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })} />

      <View style={[styles.inputBar, { backgroundColor: colors.surface, borderTopColor: colors.border, paddingBottom: Math.max(insets.bottom, 8) }]}>
        <View style={[styles.inputContainer, { backgroundColor: colors.surfaceElevated }]}>
          <TextInput style={[styles.textInput, { color: colors.textPrimary }]} placeholder="Type a message..." placeholderTextColor={colors.textMuted} value={messageText} onChangeText={setMessageText} multiline maxLength={1000} />
        </View>
        <TouchableOpacity style={[styles.sendButton, { backgroundColor: colors.primaryGold }, !messageText.trim() && styles.sendButtonDisabled]} onPress={handleSend} disabled={!messageText.trim()}>
          <Ionicons name="send" size={20} color="#1A1A2E" />
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { alignItems: 'center', justifyContent: 'center' },
  header: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 12, paddingVertical: 10, borderBottomWidth: 1 },
  backButton: { marginRight: 4, padding: 4 },
  headerInfo: { marginLeft: 10, flex: 1 },
  nameRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  headerName: { fontSize: 16, fontWeight: '600' },
  headerStatus: { fontSize: 12 },
  monitoredBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 4, paddingVertical: 4, borderBottomWidth: 1 },
  monitoredText: { fontSize: 11, fontWeight: '500' },
  messagesList: { paddingVertical: 16 },
  inputBar: { flexDirection: 'row', alignItems: 'flex-end', paddingHorizontal: 12, paddingTop: 8, borderTopWidth: 1, gap: 8 },
  inputContainer: { flex: 1, borderRadius: 20, paddingHorizontal: 16, paddingVertical: 10, maxHeight: 100 },
  textInput: { fontSize: 15, lineHeight: 20 },
  sendButton: { width: 40, height: 40, borderRadius: 20, alignItems: 'center', justifyContent: 'center', marginBottom: 2 },
  sendButtonDisabled: { opacity: 0.4 },
});
