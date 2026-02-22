import React from 'react';
import { TouchableOpacity, Text, StyleSheet, ViewStyle, TextStyle, ActivityIndicator } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface ButtonProps {
  title: string;
  onPress: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'gold' | 'danger';
  size?: 'small' | 'medium' | 'large';
  disabled?: boolean;
  loading?: boolean;
  style?: ViewStyle;
  textStyle?: TextStyle;
  icon?: React.ReactNode;
  accessibilityLabel?: string;
}

export default function Button({
  title, onPress, variant = 'primary', size = 'medium',
  disabled = false, loading = false, style, textStyle, icon, accessibilityLabel,
}: ButtonProps) {
  const { colors } = useTheme();

  const variantStyles: Record<string, ViewStyle> = {
    primary: { backgroundColor: colors.primaryBlue },
    secondary: { backgroundColor: colors.surfaceElevated, borderWidth: 1, borderColor: colors.border },
    outline: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: colors.primaryBlue },
    gold: { backgroundColor: colors.primaryGold },
    danger: { backgroundColor: colors.error },
  };

  const variantTextColors: Record<string, string> = {
    primary: '#FFFFFF',
    secondary: colors.textPrimary,
    outline: colors.primaryBlue,
    gold: '#1A1A2E',
    danger: '#FFFFFF',
  };

  const sizeStyles: Record<string, ViewStyle> = {
    small: { paddingVertical: 6, paddingHorizontal: 12, borderRadius: 6 },
    medium: { paddingVertical: 12, paddingHorizontal: 20 },
    large: { paddingVertical: 16, paddingHorizontal: 24 },
  };

  const sizeText: Record<string, number> = { small: 13, medium: 16, large: 18 };

  return (
    <TouchableOpacity
      style={[styles.base, variantStyles[variant], sizeStyles[size], disabled && styles.disabled, style]}
      onPress={onPress}
      disabled={disabled || loading}
      activeOpacity={0.8}
      accessibilityLabel={accessibilityLabel || title}
      accessibilityRole="button"
    >
      {loading ? (
        <ActivityIndicator color={variantTextColors[variant]} />
      ) : (
        <>
          {icon}
          <Text style={[styles.text, { color: variantTextColors[variant], fontSize: sizeText[size] }, disabled && styles.disabledText, textStyle]}>
            {title}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', borderRadius: 8, gap: 8 },
  disabled: { opacity: 0.5 },
  text: { fontWeight: '600' },
  disabledText: { opacity: 0.7 },
});
