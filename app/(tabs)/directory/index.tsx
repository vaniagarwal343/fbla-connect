import React, { useState, useMemo } from 'react';
import { View, Text, FlatList, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../../context/ThemeContext';
import { competitiveEvents, CompetitiveEvent } from '../../../data/directory';
import SearchBar from '../../../components/ui/SearchBar';
import Badge from '../../../components/ui/Badge';

const LEVEL_FILTERS = ['Regionals', 'State', 'Nationals'];
const CATEGORY_FILTERS = ['Individual', 'Team', 'Chapter'];
const TYPE_FILTERS = ['Presentation', 'Test', 'Project', 'Case Study'];

export default function DirectoryScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const { colors } = useTheme();
  const [search, setSearch] = useState('');
  const [activeLevels, setActiveLevels] = useState<string[]>([]);
  const [activeCategories, setActiveCategories] = useState<string[]>([]);
  const [activeTypes, setActiveTypes] = useState<string[]>([]);

  const toggleFilter = (arr: string[], setArr: (v: string[]) => void, val: string) => {
    setArr(arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val]);
  };

  const filtered = useMemo(() => {
    let result = competitiveEvents;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter((e) => e.name.toLowerCase().includes(q) || e.description.toLowerCase().includes(q) || e.type.toLowerCase().includes(q));
    }
    if (activeLevels.length > 0) result = result.filter((e) => e.levels.some((l) => activeLevels.includes(l)));
    if (activeCategories.length > 0) result = result.filter((e) => activeCategories.includes(e.category));
    if (activeTypes.length > 0) result = result.filter((e) => activeTypes.includes(e.type));
    return result.sort((a, b) => a.name.localeCompare(b.name));
  }, [search, activeLevels, activeCategories, activeTypes]);

  const renderChip = (label: string, active: boolean, onPress: () => void) => (
    <TouchableOpacity key={label} style={[styles.chip, { backgroundColor: active ? colors.primaryGold : colors.surface, borderColor: active ? colors.primaryGold : colors.border }]} onPress={onPress}>
      <Text style={[styles.chipText, { color: active ? '#1A1A2E' : colors.textSecondary }]}>{label}</Text>
    </TouchableOpacity>
  );

  const renderEvent = ({ item }: { item: CompetitiveEvent }) => (
    <TouchableOpacity style={[styles.eventCard, { backgroundColor: colors.surface, borderColor: colors.border }]} onPress={() => router.push(`/(tabs)/directory/${item.id}`)} activeOpacity={0.7}>
      <View style={styles.eventInfo}>
        <Text style={[styles.eventName, { color: colors.textPrimary }]}>{item.name}</Text>
        <View style={styles.pillRow}>
          <Badge text={item.category === 'Team' ? `Team of ${item.teamSize}` : item.category} variant="blue" />
          <Badge text={item.type} variant="gold" />
        </View>
        <Text style={[styles.eventDesc, { color: colors.textSecondary }]} numberOfLines={1}>{item.description}</Text>
      </View>
      <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
    </TouchableOpacity>
  );

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Directory</Text>
      </View>

      <View style={[styles.searchContainer, { backgroundColor: colors.surface }]}>
        <SearchBar placeholder="Search events & rubrics..." value={search} onChangeText={setSearch} />
      </View>

      <View style={[styles.filtersContainer, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filtersRow}>
          {LEVEL_FILTERS.map((f) => renderChip(f, activeLevels.includes(f), () => toggleFilter(activeLevels, setActiveLevels, f)))}
          <View style={[styles.filterDivider, { backgroundColor: colors.border }]} />
          {CATEGORY_FILTERS.map((f) => renderChip(f, activeCategories.includes(f), () => toggleFilter(activeCategories, setActiveCategories, f)))}
          <View style={[styles.filterDivider, { backgroundColor: colors.border }]} />
          {TYPE_FILTERS.map((f) => renderChip(f, activeTypes.includes(f), () => toggleFilter(activeTypes, setActiveTypes, f)))}
        </ScrollView>
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderEvent}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={48} color={colors.textMuted} />
            <Text style={[styles.emptyText, { color: colors.textSecondary }]}>No events match your filters</Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  searchContainer: { paddingHorizontal: 16, paddingTop: 12, paddingBottom: 8 },
  filtersContainer: { paddingVertical: 8, borderBottomWidth: 1 },
  filtersRow: { paddingHorizontal: 16, gap: 6, alignItems: 'center' },
  chip: { paddingHorizontal: 12, paddingVertical: 6, borderRadius: 16, borderWidth: 1 },
  chipText: { fontSize: 12, fontWeight: '600' },
  filterDivider: { width: 1, height: 20, marginHorizontal: 4 },
  list: { padding: 16, gap: 8 },
  eventCard: { flexDirection: 'row', alignItems: 'center', padding: 14, borderRadius: 8, borderWidth: 1 },
  eventInfo: { flex: 1, marginRight: 8 },
  eventName: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  pillRow: { flexDirection: 'row', gap: 6, marginBottom: 6 },
  eventDesc: { fontSize: 13 },
  emptyState: { alignItems: 'center', paddingVertical: 60, gap: 12 },
  emptyText: { fontSize: 15 },
});
