import React from 'react';
import { View, Text, StyleSheet, ViewStyle } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface BadgeProps {
  text: string;
  variant?: 'gold' | 'blue' | 'green' | 'red' | 'gray';
  style?: ViewStyle;
}

export default function Badge({ text, variant = 'gold', style }: BadgeProps) {
  const { colors, isDark } = useTheme();
  const variantColors: Record<string, { bg: string; text: string }> = {
    gold: { bg: isDark ? '#3D2800' : '#FEF3C7', text: colors.primaryGold },
    blue: { bg: isDark ? '#1A2744' : '#DBEAFE', text: colors.primaryBlue },
    green: { bg: isDark ? '#0A2E1F' : '#D1FAE5', text: colors.success },
    red: { bg: isDark ? '#2E0A0A' : '#FEE2E2', text: colors.error },
    gray: { bg: isDark ? colors.surfaceElevated : '#F3F4F6', text: colors.textSecondary },
  };
  const c = variantColors[variant];
  return (
    <View style={[styles.badge, { backgroundColor: c.bg }, style]}>
      <Text style={[styles.text, { color: c.text }]}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { paddingHorizontal: 8, paddingVertical: 3, borderRadius: 12, alignSelf: 'flex-start' },
  text: { fontSize: 11, fontWeight: '600' },
});
