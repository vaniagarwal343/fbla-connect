import React from 'react';
import { Tabs } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../context/ThemeContext';

type IoniconsName = React.ComponentProps<typeof Ionicons>['name'];

const TAB_CONFIG: { name: string; title: string; activeIcon: IoniconsName; inactiveIcon: IoniconsName }[] = [
  { name: 'index', title: 'Home', activeIcon: 'home', inactiveIcon: 'home-outline' },
  { name: 'chat', title: 'Chat', activeIcon: 'chatbubble', inactiveIcon: 'chatbubble-outline' },
  { name: 'events', title: 'Events', activeIcon: 'calendar', inactiveIcon: 'calendar-outline' },
  { name: 'directory', title: 'Directory', activeIcon: 'search', inactiveIcon: 'search-outline' },
  { name: 'profile', title: 'Profile', activeIcon: 'person', inactiveIcon: 'person-outline' },
];

export default function TabsLayout() {
  const { colors } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primaryGold,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          backgroundColor: colors.tabBarBg,
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: 88,
          paddingTop: 8,
          paddingBottom: 28,
        },
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
      }}
    >
      {TAB_CONFIG.map((tab) => (
        <Tabs.Screen
          key={tab.name}
          name={tab.name}
          options={{
            title: tab.title,
            tabBarIcon: ({ focused }) => (
              <Ionicons name={focused ? tab.activeIcon : tab.inactiveIcon} size={24} color={focused ? colors.primaryGold : colors.textMuted} />
            ),
          }}
        />
      ))}
    </Tabs>
  );
}
