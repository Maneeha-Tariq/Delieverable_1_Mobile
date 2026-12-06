
import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { COLORS } from '../constants/theme';
import { SkillSwapProvider } from './context/SkillSwapContext';

export default function RootLayout() {
  return (
    <SkillSwapProvider>
      <>
        <StatusBar
          style="dark"
          backgroundColor={COLORS.cream}
        />

        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: {
              backgroundColor: COLORS.cream,
            },
            animation: 'fade_from_bottom',
          }}
        >
          <Stack.Screen name="(tabs)" />

          <Stack.Screen
            name="skill/[id]"
            options={{
              animation: 'slide_from_right',
            }}
          />

          <Stack.Screen
            name="post-skill"
            options={{
              animation: 'slide_from_bottom',
            }}
          />

          <Stack.Screen name="welcome" />
          <Stack.Screen name="edit-profile" />
          <Stack.Screen name="forgot-password" />
          <Stack.Screen name="settings" />
          <Stack.Screen name="student-profile" />
          <Stack.Screen name="notifications" />
          <Stack.Screen name="login" />
          <Stack.Screen name="signup" />

          {/* Correct session route */}
          <Stack.Screen
            name="session-schedule"
            options={{
              headerShown: false,
              animation: 'slide_from_right',
            }}
          />
        </Stack>
      </>
    </SkillSwapProvider>
  );
}
