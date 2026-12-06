
import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, Heading
} from '../components/UI';
import { COLORS } from '../constants/theme';

export default function Settings() {
  const router = useRouter();

  const [notificationsEnabled, setNotificationsEnabled] = useState(true);
  const [emailUpdates, setEmailUpdates] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  const SettingRow = ({ title, subtitle, value, onValueChange }) => (
    <View style={{
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      paddingVertical: 17,
      borderBottomWidth: 1,
      borderBottomColor: COLORS.line
    }}>
      <View style={{ flex: 1, paddingRight: 12 }}>
        <Text style={{
          color: COLORS.dark,
          fontSize: 13,
          fontWeight: '800'
        }}>
          {title}
        </Text>

        <Text style={{
          color: COLORS.muted,
          fontSize: 11,
          marginTop: 5
        }}>
          {subtitle}
        </Text>
      </View>

      <Switch
        value={value}
        onValueChange={onValueChange}
        trackColor={{
          false: COLORS.line,
          true: COLORS.purple
        }}
        thumbColor={COLORS.white}
      />
    </View>
  );

  const LinkRow = ({ title, onPress }) => (
    <TouchableOpacity
      onPress={onPress}
      style={{
        paddingVertical: 17,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.line,
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}
    >
      <Text style={{
        color: COLORS.dark,
        fontSize: 13,
        fontWeight: '800'
      }}>
        {title}
      </Text>

      <Text style={{
        color: COLORS.purple,
        fontSize: 19
      }}>
        →
      </Text>
    </TouchableOpacity>
  );

  return (
    <Screen>
      <FadeIn>
        <Text
          onPress={() => router.back()}
          style={{
            color: COLORS.purple,
            fontWeight: '800',
            marginBottom: 22
          }}
        >
          ←  Back
        </Text>

        <Heading
          title="Settings"
          subtitle="Manage your app preferences and account."
        />
      </FadeIn>

      <FadeIn delay={100}>
        <View style={{
          backgroundColor: COLORS.white,
          borderRadius: 19,
          paddingHorizontal: 17,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: COLORS.line
        }}>
          <Text style={{
            color: COLORS.purple,
            fontSize: 11,
            fontWeight: '900',
            marginTop: 17
          }}>
            PREFERENCES
          </Text>

          <SettingRow
            title="Push Notifications"
            subtitle="Receive updates about skill requests."
            value={notificationsEnabled}
            onValueChange={setNotificationsEnabled}
          />

          <SettingRow
            title="Email Updates"
            subtitle="Get important updates by email."
            value={emailUpdates}
            onValueChange={setEmailUpdates}
          />

          <SettingRow
            title="Dark Mode"
            subtitle="Switch to a darker appearance."
            value={darkMode}
            onValueChange={setDarkMode}
          />
        </View>
      </FadeIn>

      <FadeIn delay={170}>
        <View style={{
          backgroundColor: COLORS.white,
          borderRadius: 19,
          paddingHorizontal: 17,
          marginBottom: 20,
          borderWidth: 1,
          borderColor: COLORS.line
        }}>
          <Text style={{
            color: COLORS.purple,
            fontSize: 11,
            fontWeight: '900',
            marginTop: 17
          }}>
            ACCOUNT
          </Text>

          <LinkRow
            title="Edit Profile"
            onPress={() => router.push('/edit-profile')}
          />

          <LinkRow
            title="Notifications"
            onPress={() => router.push('/notification')}
          />

          <LinkRow
            title="Privacy Policy"
            onPress={() => {}}
          />

          <LinkRow
            title="Help & Support"
            onPress={() => {}}
          />
        </View>
      </FadeIn>

      <FadeIn delay={230}>
        <TouchableOpacity
          onPress={() => router.replace('/login')}
          style={{
            backgroundColor: COLORS.pink,
            borderRadius: 15,
            padding: 16,
            alignItems: 'center'
          }}
        >
          <Text style={{
            color: '#C44C70',
            fontSize: 13,
            fontWeight: '900'
          }}>
            Log Out
          </Text>
        </TouchableOpacity>

        <Text style={{
          color: COLORS.muted,
          textAlign: 'center',
          fontSize: 10,
          marginTop: 22
        }}>
          SkillSwap Mobile • Version 1.0.0
        </Text>
      </FadeIn>
    </Screen>
  );
}
