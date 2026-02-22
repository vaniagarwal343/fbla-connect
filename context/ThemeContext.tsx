import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface ThemeColors {
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  primaryBlue: string;
  primaryGold: string;
  accentBlue: string;
  success: string;
  error: string;
  messageSent: string;
  messageReceived: string;
  tabBarBg: string;
  statusBarStyle: 'light' | 'dark';
}

const darkTheme: ThemeColors = {
  background: '#0F0F1A',
  surface: '#1A1A2E',
  surfaceElevated: '#232340',
  border: '#2A2A45',
  textPrimary: '#F0F0F5',
  textSecondary: '#8888A0',
  textMuted: '#55556A',
  primaryBlue: '#4A90D9',
  primaryGold: '#F2A900',
  accentBlue: '#003478',
  success: '#10B981',
  error: '#EF4444',
  messageSent: '#003478',
  messageReceived: '#232340',
  tabBarBg: '#12121F',
  statusBarStyle: 'light',
};

const lightTheme: ThemeColors = {
  background: '#F8F9FA',
  surface: '#FFFFFF',
  surfaceElevated: '#FFFFFF',
  border: '#E5E7EB',
  textPrimary: '#1A1A2E',
  textSecondary: '#6B7280',
  textMuted: '#9CA3AF',
  primaryBlue: '#003478',
  primaryGold: '#F2A900',
  accentBlue: '#003478',
  success: '#10B981',
  error: '#EF4444',
  messageSent: '#003478',
  messageReceived: '#F0F0F0',
  tabBarBg: '#FFFFFF',
  statusBarStyle: 'dark',
};

interface ThemeContextType {
  colors: ThemeColors;
  isDark: boolean;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [isDark, setIsDark] = useState(true);

  const toggleTheme = () => setIsDark((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ colors: isDark ? darkTheme : lightTheme, isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within a ThemeProvider');
  return context;
}
