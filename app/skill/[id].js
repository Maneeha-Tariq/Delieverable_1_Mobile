
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import {
  Screen, FadeIn, Avatar, PrimaryButton
} from '../../components/UI';
import { COLORS } from '../../constants/theme';
import { skills } from '../../constants/data';

export default function SkillDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const skill = skills.find(item => String(item.id) === String(id));

  if (!skill) {
    return (
      <Screen>
        <Text style={{ color: COLORS.dark, fontSize: 18 }}>
          Skill not found
        </Text>
        <PrimaryButton title="Go Back" onPress={() => router.back()} />
      </Screen>
    );
  }

  return (
    <Screen>
      <FadeIn>
        <Text
          onPress={() => router.back()}
          style={{
            color: COLORS.purple,
            fontSize: 14,
            fontWeight: '800',
            marginBottom: 25
          }}
        >
          ←  Back
        </Text>

        <View style={{
          backgroundColor: COLORS.lavender,
          height: 170,
          borderRadius: 25,
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: 23
        }}>
          <Text style={{ fontSize: 65 }}>✧</Text>
          <Text style={{
            color: COLORS.purple,
            fontWeight: '800',
            marginTop: 5
          }}>
            SKILLSWAP
          </Text>
        </View>
      </FadeIn>

      <FadeIn delay={100}>
        <Text style={{
          color: COLORS.purple,
          fontSize: 11,
          fontWeight: '800',
          letterSpacing: 1
        }}>
          {skill.category?.toUpperCase() || 'SKILL'}
        </Text>

        <Text style={{
          color: COLORS.dark,
          fontSize: 26,
          fontWeight: '900',
          marginTop: 8
        }}>
          {skill.title}
        </Text>

        <Text style={{
          color: COLORS.muted,
          fontSize: 13,
          lineHeight: 21,
          marginTop: 12
        }}>
          {skill.description || 'Learn this skill through a friendly student-to-student skill exchange.'}
        </Text>
      </FadeIn>

      <FadeIn delay={160}>
        <View style={{
          backgroundColor: COLORS.white,
          borderRadius: 19,
          padding: 18,
          marginTop: 24,
          borderWidth: 1,
          borderColor: COLORS.line
        }}>
          <Text style={{
            color: COLORS.dark,
            fontSize: 16,
            fontWeight: '900',
            marginBottom: 15
          }}>
            Skill instructor
          </Text>

          <View style={{
            flexDirection: 'row',
            alignItems: 'center'
          }}>
            <Avatar initials="MT" size={48} />

            <View style={{ marginLeft: 12 }}>
              <Text style={{
                color: COLORS.dark,
                fontWeight: '900',
                fontSize: 14
              }}>
                Maneeha Tariq
              </Text>

              <Text style={{
                color: COLORS.muted,
                fontSize: 11,
                marginTop: 4
              }}>
                Student • SkillSwap Member
              </Text>
            </View>
          </View>
        </View>
      </FadeIn>

      <FadeIn delay={220}>
        <View style={{
          backgroundColor: COLORS.mint,
          borderRadius: 18,
          padding: 17,
          marginTop: 18
        }}>
          <Text style={{
            color: COLORS.dark,
            fontWeight: '900',
            fontSize: 14
          }}>
            ✨ Ready to learn something new?
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            lineHeight: 19,
            marginTop: 7
          }}>
            Send a skill exchange request and connect with the instructor.
          </Text>
        </View>
      </FadeIn>

      <PrimaryButton
        title="Send Exchange Request  →"
        onPress={() => router.push('/(tabs)/request')}
        style={{ marginTop: 22 }}
      />
    </Screen>
  );
}
