import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, Share, Alert } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { competitiveEvents } from '../../../data/directory';
import Badge from '../../../components/ui/Badge';
import Button from '../../../components/ui/Button';

export default function EventDetailScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const { id } = useLocalSearchParams<{ id: string }>();
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const event = competitiveEvents.find((e) => e.id === id);

  if (!event) {
    return <View style={[styles.container, styles.centered, { backgroundColor: colors.background, paddingTop: insets.top }]}><Text style={{ color: colors.textSecondary }}>Event not found</Text></View>;
  }

  const toggleCategory = (name: string) => {
    setExpandedCategories((prev) => prev.includes(name) ? prev.filter((n) => n !== name) : [...prev, name]);
  };

  const handleShare = async () => {
    try { await Share.share({ message: `${event.name}\n${event.category} - ${event.type}\n\n${event.description}\n\nShared via FBLA Connect` }); } catch {}
  };

  return (
    <ScrollView style={[styles.container, { backgroundColor: colors.background }]} bounces={false}>
      <View style={[styles.heroSection, { backgroundColor: colors.accentBlue, paddingTop: insets.top }]}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}><Ionicons name="chevron-back" size={24} color="#FFFFFF" /></TouchableOpacity>
        <View style={styles.heroContent}>
          <Text style={styles.heroTitle}>{event.name}</Text>
          <View style={styles.heroPills}>
            <Badge text={event.category === 'Team' ? `Team of ${event.teamSize}` : event.category} variant="blue" />
            <Badge text={event.type} variant="gold" />
            <Badge text={`${event.totalPoints} pts`} variant="gray" />
          </View>
        </View>
      </View>

      <View style={styles.body}>
        <View style={[styles.descCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Text style={[styles.descTitle, { color: colors.textPrimary }]}>About</Text>
          <Text style={[styles.descText, { color: colors.textSecondary }]}>{event.description}</Text>
          <View style={styles.levelRow}>
            <Text style={[styles.levelLabel, { color: colors.textMuted }]}>Levels: </Text>
            {event.levels.map((l) => <Badge key={l} text={l} variant="blue" style={{ marginRight: 4 }} />)}
          </View>
        </View>

        <Text style={[styles.rubricTitle, { color: colors.textPrimary }]}>Rubric</Text>

        {event.rubric.map((cat) => {
          const isExpanded = expandedCategories.includes(cat.name);
          return (
            <View key={cat.name} style={[styles.rubricCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <TouchableOpacity style={styles.rubricHeader} onPress={() => toggleCategory(cat.name)} activeOpacity={0.7}>
                <View style={styles.rubricHeaderLeft}>
                  <Text style={[styles.rubricCatName, { color: colors.textPrimary }]}>{cat.name}</Text>
                </View>
                <View style={styles.rubricHeaderRight}>
                  <Text style={[styles.rubricPts, { color: colors.primaryGold }]}>{cat.maxPoints} pts</Text>
                  <Ionicons name={isExpanded ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textMuted} />
                </View>
              </TouchableOpacity>
              {isExpanded && cat.subcategories && (
                <View style={[styles.rubricBody, { borderTopColor: colors.border }]}>
                  {cat.subcategories.map((sub) => (
                    <View key={sub.name} style={styles.subRow}>
                      <View style={styles.subInfo}>
                        <Text style={[styles.subName, { color: colors.textSecondary }]}>{sub.name}</Text>
                      </View>
                      <Text style={[styles.subPts, { color: colors.textMuted }]}>{sub.maxPoints} pts</Text>
                      <View style={[styles.progressBarBg, { backgroundColor: colors.border }]}>
                        <View style={[styles.progressBarFill, { backgroundColor: colors.primaryGold, width: `${(sub.maxPoints / event.totalPoints) * 100}%` as any }]} />
                      </View>
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        })}

        <View style={styles.actionRow}>
          <Button title="Register" onPress={() => Alert.alert('Registered!', `You've been registered for ${event.name}.`)} variant="gold" style={styles.actionBtn} />
          <Button title="Share" onPress={handleShare} variant="outline" style={styles.actionBtn} />
        </View>

        <View style={{ height: 40 }} />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  centered: { alignItems: 'center', justifyContent: 'center' },
  heroSection: { paddingBottom: 24 },
  backButton: { padding: 16, alignSelf: 'flex-start' },
  heroContent: { paddingHorizontal: 16 },
  heroTitle: { fontSize: 24, fontWeight: '700', color: '#FFFFFF', marginBottom: 12 },
  heroPills: { flexDirection: 'row', gap: 6 },
  body: { padding: 16 },
  descCard: { borderRadius: 8, borderWidth: 1, padding: 16, marginBottom: 20 },
  descTitle: { fontSize: 16, fontWeight: '700', marginBottom: 8 },
  descText: { fontSize: 14, lineHeight: 21, marginBottom: 12 },
  levelRow: { flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap' },
  levelLabel: { fontSize: 13 },
  rubricTitle: { fontSize: 18, fontWeight: '700', marginBottom: 12 },
  rubricCard: { borderRadius: 8, borderWidth: 1, marginBottom: 8, overflow: 'hidden' },
  rubricHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 14 },
  rubricHeaderLeft: { flex: 1 },
  rubricCatName: { fontSize: 15, fontWeight: '600' },
  rubricHeaderRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  rubricPts: { fontSize: 14, fontWeight: '700' },
  rubricBody: { paddingHorizontal: 14, paddingBottom: 14, borderTopWidth: 1 },
  subRow: { paddingVertical: 8 },
  subInfo: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  subName: { fontSize: 13, flex: 1 },
  subPts: { fontSize: 12, fontWeight: '600', marginBottom: 4 },
  progressBarBg: { height: 3, borderRadius: 2, overflow: 'hidden', marginTop: 2 },
  progressBarFill: { height: '100%', borderRadius: 2 },
  actionRow: { flexDirection: 'row', gap: 12, marginTop: 20 },
  actionBtn: { flex: 1 },
});
