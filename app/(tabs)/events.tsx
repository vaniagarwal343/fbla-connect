import React, { useState, useMemo } from 'react';
import { View, Text, Image, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Calendar } from 'react-native-calendars';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';
import { useData } from '../../context/DataContext';
import { eventDates } from '../../data/events';
import TabToggle from '../../components/ui/TabToggle';
import EventCard from '../../components/events/EventCard';
import Badge from '../../components/ui/Badge';

export default function EventsScreen() {
  const insets = useSafeAreaInsets();
  const { colors } = useTheme();
  const { events, toggleRegister } = useData();
  const [activeTab, setActiveTab] = useState('Upcoming');
  const [selectedDate, setSelectedDate] = useState('');
  const today = new Date().toISOString().split('T')[0];

  const sortedEvents = useMemo(() => {
    let result = activeTab === 'My Events' ? events.filter((e) => e.isRegistered) : events;
    if (selectedDate) {
      result = result.filter((e) => {
        if (e.startDate === selectedDate) return true;
        if (e.endDate) return selectedDate >= e.startDate && selectedDate <= e.endDate;
        return false;
      });
    }
    return result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  }, [events, activeTab, selectedDate]);

  const nextEvent = useMemo(() => events.filter((e) => new Date(e.startDate) >= new Date()).sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime())[0], [events]);

  const grouped = useMemo(() => {
    const groups: Record<string, typeof sortedEvents> = {};
    sortedEvents.forEach((e) => {
      const d = new Date(e.startDate);
      const key = d.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
      if (!groups[key]) groups[key] = [];
      groups[key].push(e);
    });
    return Object.entries(groups);
  }, [sortedEvents]);

  const markedDates = useMemo(() => {
    const marks: Record<string, any> = {};
    Object.entries(eventDates).forEach(([date, value]) => {
      marks[date] = { marked: true, dotColor: value.dots[0]?.color || colors.primaryBlue };
    });
    if (selectedDate) marks[selectedDate] = { ...marks[selectedDate], selected: true, selectedColor: colors.primaryBlue };
    marks[today] = { ...marks[today], today: true, ...(selectedDate !== today ? { selectedColor: colors.primaryGold, selected: true } : {}) };
    return marks;
  }, [selectedDate, today, colors]);

  return (
    <View style={[styles.container, { backgroundColor: colors.background, paddingTop: insets.top }]}>
      <View style={[styles.header, { backgroundColor: colors.surface, borderBottomColor: colors.border }]}>
        <View style={styles.headerLeft}>
          <Image source={require('../../assets/fbla-logo.png')} style={styles.miniLogo} resizeMode="contain" />
          <Text style={[styles.headerTitle, { color: colors.textPrimary }]}>Events</Text>
        </View>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.toggleContainer}>
          <TabToggle tabs={['Upcoming', 'My Events']} activeTab={activeTab} onTabPress={setActiveTab} />
        </View>

        <View style={[styles.calendarContainer, { backgroundColor: colors.surface, borderColor: colors.border }]}>
          <Calendar
            current={today}
            onDayPress={(day: any) => setSelectedDate(day.dateString === selectedDate ? '' : day.dateString)}
            markedDates={markedDates}
            theme={{
              backgroundColor: colors.surface, calendarBackground: colors.surface,
              textSectionTitleColor: colors.textSecondary, selectedDayBackgroundColor: colors.primaryBlue,
              selectedDayTextColor: '#FFFFFF', todayTextColor: colors.primaryGold,
              dayTextColor: colors.textPrimary, textDisabledColor: colors.textMuted,
              arrowColor: colors.primaryBlue, monthTextColor: colors.textPrimary,
              textMonthFontWeight: '700', textMonthFontSize: 17, textDayFontSize: 14, textDayHeaderFontSize: 12,
            }}
          />
        </View>

        {selectedDate && (
          <View style={styles.filterNote}>
            <Text style={[styles.filterText, { color: colors.textSecondary }]}>Showing events for {new Date(selectedDate + 'T12:00:00').toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
            <TouchableOpacity onPress={() => setSelectedDate('')}><Text style={{ color: colors.primaryBlue, fontWeight: '600', fontSize: 13 }}>Clear</Text></TouchableOpacity>
          </View>
        )}

        {activeTab === 'Upcoming' && nextEvent && !selectedDate && (
          <View style={styles.featuredSection}>
            <Text style={[styles.sectionLabel, { color: colors.textSecondary }]}>NEXT EVENT</Text>
            <View style={[styles.featuredCard, { backgroundColor: colors.surface, borderColor: colors.border }]}>
              <View style={[styles.featuredAccent, { backgroundColor: colors.primaryGold }]} />
              <View style={styles.featuredContent}>
                <Text style={[styles.featuredTitle, { color: colors.textPrimary }]}>{nextEvent.title}</Text>
                <View style={styles.metaRow}>
                  <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
                  <Text style={[styles.metaText, { color: colors.textSecondary }]}>{new Date(nextEvent.startDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</Text>
                </View>
                {nextEvent.location && <View style={styles.metaRow}><Ionicons name="location-outline" size={14} color={colors.textMuted} /><Text style={[styles.metaText, { color: colors.textSecondary }]}>{nextEvent.location}</Text></View>}
                <Badge text={`${nextEvent.daysAway} days away`} variant="gold" style={{ marginTop: 8 }} />
              </View>
            </View>
          </View>
        )}

        <View style={styles.eventsContainer}>
          {grouped.length > 0 ? (
            grouped.map(([month, evts]) => (
              <View key={month}>
                <Text style={[styles.monthHeader, { color: colors.textSecondary }]}>{month}</Text>
                {evts.map((event) => (
                  <EventCard key={event.id} event={event} onRegister={() => toggleRegister(event.id)} />
                ))}
              </View>
            ))
          ) : (
            <View style={styles.emptyState}>
              <Ionicons name="calendar-outline" size={48} color={colors.textMuted} />
              <Text style={[styles.emptyText, { color: colors.textSecondary }]}>
                {activeTab === 'My Events' ? "You haven't registered for any events yet" : 'No events found for this date'}
              </Text>
            </View>
          )}
        </View>
        <View style={{ height: 20 }} />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingVertical: 12, borderBottomWidth: 1 },
  headerLeft: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  miniLogo: { width: 28, height: 28 },
  headerTitle: { fontSize: 28, fontWeight: '700' },
  toggleContainer: { paddingHorizontal: 16, paddingTop: 16, paddingBottom: 12 },
  calendarContainer: { marginHorizontal: 16, borderRadius: 12, overflow: 'hidden', borderWidth: 1 },
  filterNote: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 16, paddingTop: 12 },
  filterText: { fontSize: 13 },
  featuredSection: { paddingHorizontal: 16, paddingTop: 20 },
  sectionLabel: { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 8 },
  featuredCard: { flexDirection: 'row', borderRadius: 8, overflow: 'hidden', borderWidth: 1 },
  featuredAccent: { width: 4 },
  featuredContent: { flex: 1, padding: 16 },
  featuredTitle: { fontSize: 18, fontWeight: '700', marginBottom: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  metaText: { fontSize: 13 },
  eventsContainer: { paddingHorizontal: 16, paddingTop: 16 },
  monthHeader: { fontSize: 12, fontWeight: '700', letterSpacing: 1, marginBottom: 8, marginTop: 8 },
  emptyState: { alignItems: 'center', paddingVertical: 40, gap: 12 },
  emptyText: { fontSize: 15, textAlign: 'center' },
});
