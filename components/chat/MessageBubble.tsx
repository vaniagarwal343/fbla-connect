import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';
import { Message } from '../../constants/types';

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const { colors } = useTheme();
  return (
    <View style={[styles.container, message.isMe ? styles.sentContainer : styles.receivedContainer]}>
      <View style={[styles.bubble, message.isMe ? [styles.sentBubble, { backgroundColor: colors.messageSent }] : [styles.receivedBubble, { backgroundColor: colors.messageReceived }]]}>
        <Text style={[styles.text, { color: message.isMe ? '#FFFFFF' : colors.textPrimary }]}>{message.text}</Text>
      </View>
      <Text style={[styles.time, { color: colors.textMuted }, message.isMe ? styles.sentTime : styles.receivedTime]}>{message.timestamp}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { marginVertical: 4, marginHorizontal: 16, maxWidth: '78%' },
  sentContainer: { alignSelf: 'flex-end' },
  receivedContainer: { alignSelf: 'flex-start' },
  bubble: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: 18 },
  sentBubble: { borderBottomRightRadius: 4 },
  receivedBubble: { borderBottomLeftRadius: 4 },
  text: { fontSize: 15, lineHeight: 21 },
  time: { fontSize: 11, marginTop: 3 },
  sentTime: { textAlign: 'right' },
  receivedTime: { textAlign: 'left' },
});
