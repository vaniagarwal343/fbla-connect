import React from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Alert, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';
import { useData } from '../../context/DataContext';
import Avatar from '../../components/ui/Avatar';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';

const achievements = [
  { id: 'a1', icon: 'trophy' as const, label: 'Regional Winner', color: '#F2A900' },
  { id: 'a2', icon: 'ribbon' as const, label: 'SLC Qualifier', color: '#4A90D9' },
  { id: 'a3', icon: 'star' as const, label: 'Top 10 Chapter', color: '#F2A900' },
  { id: 'a4', icon: 'people' as const, label: 'Community Leader', color: '#10B981' },
];

const resources = [
  { id: 'r1', icon: 'book-outline' as const, label: 'Competitive Events Guide', url: 'https://www.fbla-pbl.org/competitive-events/' },
  { id: 'r2', icon: 'shirt-outline' as const, label: 'Dress Code Guidelines', url: 'https://www.fbla-pbl.org/' },
  { id: 'r3', icon: 'school-outline' as const, label: 'Study Materials', url: 'https://www.fbla-pbl.org/' },
  { id: 'r4', icon: 'shield-checkmark-outline' as const, label: 'Honor Code', url: 'https://www.fbla-pbl.org/' },
];

export default function ProfileScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { user, signOut, isAdmin } = useAuth();
  const { events } = useData();
  const registeredEvents = events.filter((e) => e.isRegistered);

  const handleSignOut = () => {
    Alert.alert('Sign Out', 'Are you sure you want to sign out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Sign Out', style: 'destructive', onPress: signOut },
    ]);
  };

  if (!user) return null;

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} bounces={false}>
      <View style={[styles.heroSection, { paddingTop: insets.top + 16, backgroundColor: colors.accentBlue }]}>
        <View style={styles.profileInfo}>
          <Avatar uri={user.avatarUrl} name={user.name} size={80} borderColor="#FFFFFF" borderWidth={3} />
          <Text style={styles.name}>{user.name}</Text>
          <Text style={styles.school}>{user.school}</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location-outline" size={14} color="rgba(255,255,255,0.8)" />
            <Text style={styles.location}>{user.location}</Text>
          </View>
          {isAdmin && <Badge text="Admin" variant="gold" style={{ marginTop: 8 }} />}
        </View>
      </View>

      <View style={[styles.statsContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
        <View style={styles.statItem}><Text style={[styles.statNumber, { color: colors.textPrimary }]}>{user.stats.events}</Text><Text style={[styles.statLabel, { color: colors.textSecondary }]}>Events</Text></View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}><Text style={[styles.statNumber, { color: colors.textPrimary }]}>{user.stats.awards}</Text><Text style={[styles.statLabel, { color: colors.textSecondary }]}>Awards</Text></View>
        <View style={[styles.statDivider, { backgroundColor: colors.border }]} />
        <View style={styles.statItem}><Text style={[styles.statNumber, { color: colors.textPrimary }]}>{user.stats.points}</Text><Text style={[styles.statLabel, { color: colors.textSecondary }]}>Points</Text></View>
      </View>

      <Text style={[styles.connections, { color: colors.primaryGold }]}>{user.stats.connections}+ Connections</Text>

      <View style={styles.qrSection}>
        <Text style={[styles.qrTitle, { color: colors.textSecondary }]}>Scan to Connect</Text>
        <View style={[styles.qrCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Ionicons name="qr-code" size={80} color={colors.primaryBlue} />
        </View>
      </View>

      <Button title="Edit Profile" onPress={() => Alert.alert('Edit Profile', 'Coming soon!')} variant="outline" style={styles.editButton} />

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>My Competitions</Text>
        {registeredEvents.length > 0 ? registeredEvents.map((event) => (
          <TouchableOpacity key={event.id} style={[styles.competitionCard, { backgroundColor: colors.surface, borderColor: colors.border }]} activeOpacity={0.7}>
            <View style={styles.competitionInfo}>
              <Text style={[styles.competitionName, { color: colors.textPrimary }]}>{event.title}</Text>
              <Text style={[styles.competitionDate, { color: colors.textSecondary }]}>{new Date(event.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}</Text>
            </View>
            <Badge text="Registered" variant="green" />
          </TouchableOpacity>
        )) : (
          <Text style={[styles.emptyText, { color: colors.textMuted }]}>No competitions registered yet</Text>
        )}
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Achievements</Text>
        <View style={styles.achievementsGrid}>
          {achievements.map((a) => (
            <View key={a.id} style={[styles.achievementItem, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={[styles.achievementIcon, { backgroundColor: a.color + '20' }]}>
                <Ionicons name={a.icon} size={24} color={a.color} />
              </View>
              <Text style={[styles.achievementLabel, { color: colors.textPrimary }]}>{a.label}</Text>
            </View>
          ))}
        </View>
      </View>

      <View style={styles.section}>
        <Text style={[styles.sectionTitle, { color: colors.textPrimary }]}>Resources</Text>
        {resources.map((r) => (
          <TouchableOpacity key={r.id} style={[styles.resourceRow, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => Linking.openURL(r.url)}>
            <Ionicons name={r.icon} size={20} color={colors.primaryBlue} />
            <Text style={[styles.resourceText, { color: colors.textPrimary }]}>{r.label}</Text>
            <Ionicons name="open-outline" size={16} color={colors.textMuted} />
          </TouchableOpacity>
        ))}
      </View>

      <TouchableOpacity style={styles.signOutButton} onPress={handleSignOut}>
        <Text style={[styles.signOutText, { color: colors.textSecondary }]}>Sign Out</Text>
      </TouchableOpacity>
      <View style={{ height: 40 }} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heroSection: { paddingBottom: 32 },
  profileInfo: { alignItems: 'center', paddingHorizontal: 16 },
  name: { fontSize: 24, fontWeight: '700', color: '#FFFFFF', marginTop: 12 },
  school: { fontSize: 15, color: 'rgba(255,255,255,0.9)', marginTop: 4 },
  locationRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 4 },
  location: { fontSize: 13, color: 'rgba(255,255,255,0.8)' },
  statsContainer: { flexDirection: 'row', marginHorizontal: 16, marginTop: -16, borderRadius: 12, paddingVertical: 16, borderWidth: 1 },
  statItem: { flex: 1, alignItems: 'center' },
  statNumber: { fontSize: 20, fontWeight: '700' },
  statLabel: { fontSize: 12, marginTop: 2 },
  statDivider: { width: 1 },
  connections: { textAlign: 'center', fontSize: 14, fontWeight: '600', marginTop: 12 },
  qrSection: { alignItems: 'center', marginTop: 20 },
  qrTitle: { fontSize: 14, fontWeight: '600', marginBottom: 8 },
  qrCard: { padding: 16, borderRadius: 12, borderWidth: 1 },
  editButton: { marginHorizontal: 16, marginTop: 20 },
  section: { paddingHorizontal: 16, marginTop: 28 },
  sectionTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  competitionCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14, borderRadius: 8, borderWidth: 1, marginBottom: 8 },
  competitionInfo: { flex: 1, marginRight: 12 },
  competitionName: { fontSize: 15, fontWeight: '600' },
  competitionDate: { fontSize: 13, marginTop: 2 },
  emptyText: { fontSize: 14, fontStyle: 'italic' },
  achievementsGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  achievementItem: { width: '47%', borderRadius: 12, padding: 14, alignItems: 'center', borderWidth: 1 },
  achievementIcon: { width: 48, height: 48, borderRadius: 24, alignItems: 'center', justifyContent: 'center', marginBottom: 8 },
  achievementLabel: { fontSize: 12, fontWeight: '600', textAlign: 'center' },
  resourceRow: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 8, marginBottom: 8, gap: 10, borderWidth: 1 },
  resourceText: { flex: 1, fontSize: 14, fontWeight: '500' },
  signOutButton: { alignItems: 'center', marginTop: 32, paddingVertical: 12 },
  signOutText: { fontSize: 15, fontWeight: '500', textDecorationLine: 'underline' },
});
