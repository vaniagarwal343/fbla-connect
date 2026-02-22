import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Avatar from '../ui/Avatar';
import { useTheme } from '../../context/ThemeContext';
import { User } from '../../constants/types';

interface MemberRowProps {
  user: User;
  onPress: () => void;
}

const roleLabels: Record<string, string> = { president: 'President', officer: 'Officer', advisor: 'Advisor', member: 'Member' };

export default function MemberRow({ user, onPress }: MemberRowProps) {
  const { colors } = useTheme();
  return (
    <TouchableOpacity style={[styles.container, { backgroundColor: colors.surface }]} onPress={onPress} activeOpacity={0.6} accessibilityLabel={`View ${user.name}'s profile`}>
      <Avatar uri={user.avatarUrl} name={user.name} size={44} />
      <View style={styles.info}>
        <Text style={[styles.name, { color: colors.textPrimary }]}>{user.name}</Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>{roleLabels[user.role]}, {user.school}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12 },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 15, fontWeight: '600' },
  subtitle: { fontSize: 13, marginTop: 2 },
});
