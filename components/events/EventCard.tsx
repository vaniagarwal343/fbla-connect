import React from 'react';
import { View, Text, StyleSheet, Share, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Badge from '../ui/Badge';
import Button from '../ui/Button';
import { useTheme } from '../../context/ThemeContext';
import { FBLAEvent } from '../../constants/types';

interface EventCardProps {
  event: FBLAEvent;
  onRegister: () => void;
}

export default function EventCard({ event, onRegister }: EventCardProps) {
  const { colors } = useTheme();
  const accentColors: Record<string, string> = { competition: colors.primaryGold, conference: colors.primaryGold, meeting: colors.primaryBlue, deadline: colors.error };
  const accent = accentColors[event.type] || colors.primaryBlue;

  const formatDate = () => {
    const start = new Date(event.startDate);
    const opts: Intl.DateTimeFormatOptions = { month: 'short', day: 'numeric' };
    let s = start.toLocaleDateString('en-US', opts);
    if (event.endDate) { const end = new Date(event.endDate); s += ` - ${end.toLocaleDateString('en-US', opts)}`; }
    return s;
  };

  const handleShare = async () => {
    try { await Share.share({ message: `${event.title}\n${formatDate()}${event.location ? `\n${event.location}` : ''}\n\nShared via FBLA Connect` }); } catch {}
  };

  return (
    <View style={[styles.card, { backgroundColor: colors.surface, borderColor: colors.border, borderWidth: 1 }]}>
      <View style={[styles.accentBar, { backgroundColor: accent }]} />
      <View style={styles.content}>
        <View style={styles.headerRow}>
          <Text style={[styles.title, { color: colors.textPrimary }]}>{event.title}</Text>
          {event.isRegistered && <Ionicons name="checkmark-circle" size={20} color={colors.success} />}
        </View>
        <View style={styles.metaRow}>
          <Ionicons name="calendar-outline" size={14} color={colors.textMuted} />
          <Text style={[styles.metaText, { color: colors.textSecondary }]}>{formatDate()}</Text>
        </View>
        {event.location && (
          <View style={styles.metaRow}>
            <Ionicons name="location-outline" size={14} color={colors.textMuted} />
            <Text style={[styles.metaText, { color: colors.textSecondary }]}>{event.location}</Text>
          </View>
        )}
        <View style={styles.badgeRow}>
          <Badge text={`${event.daysAway} days away`} variant={event.daysAway <= 7 ? 'red' : event.daysAway <= 30 ? 'gold' : 'gray'} />
          <Badge text={event.type.charAt(0).toUpperCase() + event.type.slice(1)} variant="blue" />
        </View>
        <View style={styles.buttonRow}>
          <Button title={event.isRegistered ? 'Registered' : 'Register'} onPress={onRegister} variant={event.isRegistered ? 'secondary' : 'primary'} size="small" style={styles.button} />
          <Button title="Share" onPress={handleShare} variant="outline" size="small" style={styles.button} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: { flexDirection: 'row', borderRadius: 8, overflow: 'hidden', marginBottom: 12 },
  accentBar: { width: 4 },
  content: { flex: 1, padding: 14 },
  headerRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 },
  title: { fontSize: 16, fontWeight: '700', flex: 1, marginRight: 8 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, marginBottom: 4 },
  metaText: { fontSize: 13 },
  badgeRow: { flexDirection: 'row', gap: 6, marginTop: 8, marginBottom: 12 },
  buttonRow: { flexDirection: 'row', gap: 8 },
  button: { flex: 1 },
});
