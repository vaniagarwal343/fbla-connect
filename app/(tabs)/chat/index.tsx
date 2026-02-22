import React, { useState } from 'react';
import { View, Text, FlatList, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { useAuth } from '../../../context/AuthContext';
import { useData } from '../../../context/DataContext';
import { mockUsers } from '../../../data/users';
import SearchBar from '../../../components/ui/SearchBar';
import ConversationRow from '../../../components/chat/ConversationRow';
import Avatar from '../../../components/ui/Avatar';

const leaders = mockUsers.filter((u) => ['advisor', 'president', 'officer'].includes(u.role));

export default function ChatListScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { isAdmin } = useAuth();
  const { conversations } = useData();
  const [search, setSearch] = useState('');

  const sorted = [...conversations].sort((a, b) => (a.isPinned && !b.isPinned ? -1 : !a.isPinned && b.isPinned ? 1 : 0));
  const filtered = sorted.filter((c) => {
    if (!search) return true;
    const name = c.isGroup ? c.groupName : c.participants[1]?.name;
    return name?.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Messages</Text>
        <TouchableOpacity accessibilityLabel="New message">
          <Ionicons name="create-outline" size={24} color={colors.primaryBlue} />
        </TouchableOpacity>
      </View>

      {/* Quick-access leader row */}
      <View style={[styles.leadersSection, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.leadersRow}>
          {leaders.map((leader, i) => (
            <TouchableOpacity key={leader.id} style={styles.leaderItem} onPress={() => router.push(`/(tabs)/chat/${conversations[0]?.id || 'c1'}`)}>
              <View>
                <Avatar uri={leader.avatarUrl} name={leader.name} size={48} />
                <View style={[styles.statusDot, { backgroundColor: i % 2 === 0 ? colors.success : colors.textMuted, borderColor: colors.surface }]} />
              </View>
              <Text style={[styles.leaderName, { color: colors.textSecondary }]} numberOfLines={1}>{leader.name.split(' ')[0]}</Text>
              <Text style={[styles.leaderRole, { color: colors.textMuted }]} numberOfLines={1}>{leader.role === 'advisor' ? 'Advisor' : leader.role === 'president' ? 'President' : 'Officer'}</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
        <SearchBar placeholder="Search conversations..." value={search} onChangeText={setSearch} />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ConversationRow conversation={item} onPress={() => router.push(`/(tabs)/chat/${item.id}`)} showShield={isAdmin} />
        )}
        ItemSeparatorComponent={() => <View style={[styles.separator, { backgroundColor: colors.border }]} />}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  leadersSection: { paddingVertical: 12, borderBottomWidth: 1 },
  leadersRow: { paddingHorizontal: 16, gap: 16 },
  leaderItem: { alignItems: 'center', width: 60 },
  statusDot: { position: 'absolute', bottom: 2, right: 2, width: 12, height: 12, borderRadius: 6, borderWidth: 2 },
  leaderName: { fontSize: 11, marginTop: 4, textAlign: 'center' },
  leaderRole: { fontSize: 9, textAlign: 'center' },
  searchContainer: { paddingHorizontal: 16, paddingVertical: 8 },
  list: { paddingBottom: 20 },
  separator: { height: 1, marginLeft: 76 },
});
