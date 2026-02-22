import React from 'react';
import { View, Image, Text, StyleSheet } from 'react-native';
import { useTheme } from '../../context/ThemeContext';

interface AvatarProps {
  uri?: string;
  name?: string;
  size?: number;
  borderColor?: string;
  borderWidth?: number;
}

export default function Avatar({ uri, name, size = 40, borderColor, borderWidth = 0 }: AvatarProps) {
  const { colors } = useTheme();
  const initials = name ? name.split(' ').map((n) => n[0]).join('').substring(0, 2).toUpperCase() : '?';

  return (
    <View style={[styles.container, { width: size, height: size, borderRadius: size / 2, borderColor: borderColor || 'transparent', borderWidth }]}>
      {uri ? (
        <Image source={{ uri }} style={{ width: size - borderWidth * 2, height: size - borderWidth * 2, borderRadius: (size - borderWidth * 2) / 2 }} accessibilityLabel={name ? `${name}'s avatar` : 'User avatar'} />
      ) : (
        <View style={[styles.placeholder, { width: size - borderWidth * 2, height: size - borderWidth * 2, borderRadius: (size - borderWidth * 2) / 2, backgroundColor: colors.primaryBlue }]}>
          <Text style={[styles.initials, { fontSize: size * 0.35 }]}>{initials}</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  placeholder: { alignItems: 'center', justifyContent: 'center' },
  initials: { color: '#FFFFFF', fontWeight: '600' },
});
