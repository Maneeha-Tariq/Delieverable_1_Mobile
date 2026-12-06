
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, Avatar, Heading, PrimaryButton
} from '../../components/UI';
import { COLORS } from '../../constants/theme';

const profileSkills = ['UI/UX Design', 'Figma', 'Canva', 'Prototyping'];

export default function Profile() {
  const router = useRouter();

  return (
    <Screen>
      <FadeIn>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 22
        }}>
          <Heading
            title="My Profile"
            subtitle="Your SkillSwap identity."
          />

          <TouchableOpacity onPress={() => router.push('/settings')}>
            <Text style={{
              fontSize: 23,
              color: COLORS.purple
            }}>
              ⚙
            </Text>
          </TouchableOpacity>
        </View>
      </FadeIn>

      <FadeIn delay={90}>
        <View style={{
          backgroundColor: COLORS.dark,
          borderRadius: 24,
          padding: 22,
          alignItems: 'center',
          marginBottom: 22
        }}>
          <Avatar
            initials="MT"
            size={82}
            backgroundColor={COLORS.lavender}
          />

          <Text style={{
            color: COLORS.white,
            fontSize: 21,
            fontWeight: '900',
            marginTop: 14
          }}>
            Maneeha Tariq
          </Text>

          <Text style={{
            color: '#E9DED5',
            fontSize: 12,
            marginTop: 5
          }}>
            Software Engineering Student
          </Text>

          <View style={{
            backgroundColor: '#65483D',
            paddingHorizontal: 13,
            paddingVertical: 7,
            borderRadius: 20,
            marginTop: 13
          }}>
            <Text style={{
              color: '#F4E6DC',
              fontSize: 10,
              fontWeight: '800'
            }}>
              ✦  SKILLSWAP MEMBER
            </Text>
          </View>

          <PrimaryButton
            title="Edit Profile"
            onPress={() => router.push('/edit-profile')}
            style={{
              backgroundColor: COLORS.purple,
              marginTop: 18,
              alignSelf: 'stretch'
            }}
          />
        </View>
      </FadeIn>

      <FadeIn delay={150}>
        <View style={{
          flexDirection: 'row',
          gap: 10,
          marginBottom: 25
        }}>
          {[
            ['12', 'Skills'],
            ['08', 'Connections'],
            ['4.9', 'Rating']
          ].map(([value, label]) => (
            <View key={label} style={{
              flex: 1,
              backgroundColor: COLORS.white,
              borderRadius: 16,
              padding: 14,
              alignItems: 'center',
              borderWidth: 1,
              borderColor: COLORS.line
            }}>
              <Text style={{
                color: COLORS.purple,
                fontSize: 20,
                fontWeight: '900'
              }}>
                {value}
              </Text>

              <Text style={{
                color: COLORS.muted,
                fontSize: 10,
                marginTop: 5
              }}>
                {label}
              </Text>
            </View>
          ))}
        </View>
      </FadeIn>

      <FadeIn delay={200}>
        <Text style={{
          color: COLORS.dark,
          fontSize: 17,
          fontWeight: '900',
          marginBottom: 9
        }}>
          About me
        </Text>

        <Text style={{
          color: COLORS.muted,
          fontSize: 13,
          lineHeight: 21,
          marginBottom: 23
        }}>
          Passionate about design and technology. I love learning new
          skills, sharing knowledge, and collaborating with other students.
        </Text>
      </FadeIn>

      <FadeIn delay={250}>
        <Text style={{
          color: COLORS.dark,
          fontSize: 17,
          fontWeight: '900',
          marginBottom: 12
        }}>
          Skills I can teach
        </Text>

        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 9,
          marginBottom: 24
        }}>
          {profileSkills.map(skill => (
            <View key={skill} style={{
              backgroundColor: COLORS.lavender,
              paddingHorizontal: 13,
              paddingVertical: 9,
              borderRadius: 20
            }}>
              <Text style={{
                color: COLORS.purple,
                fontSize: 11,
                fontWeight: '800'
              }}>
                {skill}
              </Text>
            </View>
          ))}
        </View>
      </FadeIn>

      <FadeIn delay={300}>
        <TouchableOpacity
          onPress={() => router.push('/settings')}
          style={{
            backgroundColor: COLORS.white,
            borderRadius: 15,
            padding: 16,
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: COLORS.line
          }}
        >
          <Text style={{
            color: COLORS.ink,
            fontWeight: '800',
            fontSize: 13
          }}>
            Account Settings
          </Text>

          <Text style={{
            color: COLORS.purple,
            fontSize: 18
          }}>
            →
          </Text>
        </TouchableOpacity>
      </FadeIn>
    </Screen>
  );
}
