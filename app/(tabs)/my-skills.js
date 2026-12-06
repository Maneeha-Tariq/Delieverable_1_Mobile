
import React from 'react';
import { View, Text, Pressable } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen,
  FadeIn,
  Heading,
  PrimaryButton,
} from '../../components/UI';
import { COLORS } from '../../constants/theme';
import { skills } from '../../constants/data';

const getSymbol = (category) => {
  const icons = {
    Design: '✦',
    Development: '</>',
    Creative: '✳',
    'Personal growth': '◎',
  };

  return icons[category] || '✧';
};

export default function MySkills() {
  const router = useRouter();

  // Display all available skills, maximum 7
  const mySkills = skills.slice(0, 7);

  return (
    <Screen>
      <FadeIn>
        <Text style={{
          color: COLORS.purple,
          fontSize: 11,
          fontWeight: '800',
          letterSpacing: 1.5,
        }}>
          YOUR CONTRIBUTION
        </Text>

        <Heading
          title="My Skills"
          subtitle="Your knowledge. Your creativity. Your impact."
        />
      </FadeIn>

      {/* Portfolio summary */}
      <FadeIn delay={100}>
        <View style={{
          backgroundColor: COLORS.dark,
          borderRadius: 24,
          padding: 22,
          marginTop: 12,
          marginBottom: 25,
        }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}>
            <View>
              <Text style={{
                color: '#EAD3C5',
                fontSize: 11,
                fontWeight: '800',
                letterSpacing: 1,
              }}>
                MY SKILL PORTFOLIO
              </Text>

              <Text style={{
                color: COLORS.white,
                fontSize: 38,
                fontWeight: '900',
                marginTop: 7,
              }}>
                {mySkills.length.toString().padStart(2, '0')}
              </Text>

              <Text style={{
                color: '#E9DED5',
                fontSize: 12,
                marginTop: 2,
              }}>
                Skills in your collection
              </Text>
            </View>

            <View style={{
              width: 68,
              height: 68,
              borderRadius: 22,
              backgroundColor: '#59453F',
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <Text style={{ fontSize: 32 }}>✦</Text>
            </View>
          </View>

          <View style={{
            height: 1,
            backgroundColor: '#65514A',
            marginVertical: 18,
          }} />

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
            <Text style={{ color: '#E9DED5', fontSize: 11 }}>
              Sharing knowledge
            </Text>
            <Text style={{
              color: '#F3C6A9',
              fontSize: 11,
              fontWeight: '800',
            }}>
              Keep growing ✨
            </Text>
          </View>
        </View>
      </FadeIn>

      {/* Skills heading */}
      <FadeIn delay={150}>
        <View style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 15,
        }}>
          <Text style={{
            color: COLORS.dark,
            fontSize: 19,
            fontWeight: '900',
          }}>
            Your listed skills
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            fontWeight: '700',
          }}>
            {mySkills.length} skills
          </Text>
        </View>
      </FadeIn>

      {/* Full skill cards */}
      {mySkills.map((item, index) => (
        <FadeIn key={item.id} delay={180 + index * 70}>
          <Pressable
            onPress={() => router.push(`/skill/${item.id}`)}
            style={{
              backgroundColor: item.color || '#F3E4D9',
              borderRadius: 22,
              padding: 17,
              marginBottom: 14,
              borderWidth: 1,
              borderColor: '#E8DCD3',
            }}
          >
            {/* Top row */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}>
              <View style={{
                width: 48,
                height: 48,
                borderRadius: 16,
                backgroundColor: 'rgba(255,255,255,0.65)',
                justifyContent: 'center',
                alignItems: 'center',
              }}>
                <Text style={{
                  color: COLORS.dark,
                  fontSize: 20,
                  fontWeight: '900',
                }}>
                  {getSymbol(item.category)}
                </Text>
              </View>

              <View style={{
                backgroundColor: 'rgba(255,255,255,0.7)',
                paddingHorizontal: 12,
                paddingVertical: 7,
                borderRadius: 20,
              }}>
                <Text style={{
                  color: COLORS.dark,
                  fontSize: 10,
                  fontWeight: '800',
                }}>
                  {item.tag || 'MY SKILL'}
                </Text>
              </View>
            </View>

            {/* Skill information */}
            <Text style={{
              color: COLORS.dark,
              fontSize: 19,
              fontWeight: '900',
              marginTop: 16,
            }}>
              {item.title}
            </Text>

            <Text style={{
              color: '#66564E',
              fontSize: 11,
              fontWeight: '700',
              marginTop: 5,
            }}>
              {item.category}  ·  {item.level}
            </Text>

            <Text style={{
              color: '#594D46',
              fontSize: 12,
              lineHeight: 19,
              marginTop: 11,
            }}>
              {item.description}
            </Text>

            {/* Bottom details */}
            <View style={{
              flexDirection: 'row',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginTop: 17,
              paddingTop: 13,
              borderTopWidth: 1,
              borderTopColor: 'rgba(70,50,40,0.13)',
            }}>
              <View>
                <Text style={{
                  color: '#79675D',
                  fontSize: 10,
                }}>
                  Skill owner
                </Text>
                <Text style={{
                  color: COLORS.dark,
                  fontSize: 12,
                  fontWeight: '800',
                  marginTop: 3,
                }}>
                  {item.owner}
                </Text>
              </View>

              <Text style={{
                color: COLORS.dark,
                fontSize: 12,
                fontWeight: '900',
              }}>
                ★ {item.rating}
              </Text>
            </View>

            <View style={{
              backgroundColor: 'rgba(255,255,255,0.55)',
              borderRadius: 12,
              padding: 11,
              marginTop: 12,
            }}>
              <Text style={{
                color: '#594D46',
                fontSize: 11,
                lineHeight: 17,
              }}>
                ↔ {item.exchange}
              </Text>
            </View>

            <Text style={{
              color: COLORS.dark,
              fontSize: 11,
              fontWeight: '900',
              textAlign: 'right',
              marginTop: 12,
            }}>
              VIEW SKILL  →
            </Text>
          </Pressable>
        </FadeIn>
      ))}

      {/* Add skill */}
      <FadeIn delay={300}>
        <PrimaryButton
          title="+  Add a new skill"
          onPress={() => router.push('/post-skill')}
          style={{ marginTop: 8 }}
        />

        <Text style={{
          color: COLORS.muted,
          fontSize: 11,
          textAlign: 'center',
          marginTop: 14,
          marginBottom: 15,
        }}>
          Share what you know. Learn what you love. ✨
        </Text>
      </FadeIn>
    </Screen>
  );
}
