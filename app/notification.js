
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, Heading, Avatar
} from '../components/UI';
import { COLORS } from '../constants/theme';
import { notifications } from '../constants/data';

const notificationIcons = ['✉', '✧', '✓'];

export default function Notifications() {
  const router = useRouter();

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
          title="Notifications"
          subtitle="Stay updated with your SkillSwap activity."
        />
      </FadeIn>

      <FadeIn delay={100}>
        <View style={{
          backgroundColor: COLORS.lavender,
          borderRadius: 17,
          padding: 16,
          marginBottom: 20,
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center'
        }}>
          <View>
            <Text style={{
              color: COLORS.dark,
              fontWeight: '900',
              fontSize: 14
            }}>
              You're all caught up ✨
            </Text>

            <Text style={{
              color: COLORS.muted,
              fontSize: 11,
              marginTop: 5
            }}>
              Here's your recent activity.
            </Text>
          </View>

          <Text style={{ fontSize: 27 }}>🔔</Text>
        </View>
      </FadeIn>

      <FadeIn delay={150}>
        <Text style={{
          color: COLORS.dark,
          fontWeight: '900',
          fontSize: 16,
          marginBottom: 13
        }}>
          Recent activity
        </Text>
      </FadeIn>

      {notifications.map((item, index) => (
        <FadeIn key={item.id || index} delay={200 + index * 70}>
          <TouchableOpacity
            onPress={() => router.push('/(tabs)/request')}
            style={{
              flexDirection: 'row',
              alignItems: 'flex-start',
              backgroundColor: COLORS.white,
              borderRadius: 18,
              padding: 15,
              marginBottom: 12,
              borderWidth: 1,
              borderColor: COLORS.line
            }}
          >
            <View style={{
              width: 45,
              height: 45,
              borderRadius: 15,
              backgroundColor: [
                COLORS.lavender,
                COLORS.mint,
                COLORS.peach
              ][index % 3],
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Text style={{
                fontSize: 21,
                color: COLORS.purple
              }}>
                {notificationIcons[index % 3]}
              </Text>
            </View>

            <View style={{
              flex: 1,
              marginLeft: 12
            }}>
              <Text style={{
                color: COLORS.dark,
                fontWeight: '900',
                fontSize: 13
              }}>
                {item.title}
              </Text>

              <Text style={{
                color: COLORS.muted,
                fontSize: 11,
                lineHeight: 18,
                marginTop: 5
              }}>
                {item.message}
              </Text>

              <Text style={{
                color: COLORS.purple,
                fontSize: 10,
                fontWeight: '800',
                marginTop: 8
              }}>
                {item.time}
              </Text>
            </View>

            <View style={{
              width: 7,
              height: 7,
              borderRadius: 4,
              backgroundColor: COLORS.purple,
              marginTop: 5
            }} />
          </TouchableOpacity>
        </FadeIn>
      ))}

      <Text style={{
        color: COLORS.muted,
        fontSize: 11,
        textAlign: 'center',
        marginTop: 10
      }}>
        You're part of a growing learning community 💜
      </Text>
    </Screen>
  );
}
