
import React from 'react';
import { Tabs } from 'expo-router';
import { Text } from 'react-native';

import { COLORS } from '../../constants/theme';

const icons = {
  index: '⌂',
  explore: '⌕',
  'my-skills': '✧',
  request: '⇄',
  chats: '💬',
  profile: '◎',
  sessions: '▣',
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: COLORS.purple,
        tabBarInactiveTintColor: '#A99589',

        tabBarStyle: {
          height: 68,
          paddingTop: 8,
          paddingBottom: 9,
          backgroundColor: '#FFFFFF',
          borderTopColor: COLORS.line,
          elevation: 12,
        },

        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: '700',
        },

        tabBarIcon: ({ color }) => (
          <Text style={{ color, fontSize: 22 }}>
            {icons[route.name] || '•'}
          </Text>
        ),
      })}
    >
      <Tabs.Screen name="index" options={{ title: 'Home' }} />

      <Tabs.Screen name="explore" options={{ title: 'Explore' }} />

      <Tabs.Screen name="my-skills" options={{ title: 'My Skills' }} />

      <Tabs.Screen name="request" options={{ title: 'Requests' }} />
      <Tabs.Screen name="sessions" options={{ title: 'Sessions' }} />
      <Tabs.Screen name="chats" options={{ title: 'Chats' }} />

      <Tabs.Screen name="profile" options={{ title: 'Profile' }} />
    </Tabs>
  );
}
