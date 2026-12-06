
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  Heading,
} from '../../components/UI';

import { COLORS } from '../../constants/theme';
import { useSkillSwap } from '../context/SkillSwapContext';

export default function Sessions() {
  const router = useRouter();
  const { sessions } = useSkillSwap();

  return (
    <Screen>
      <FadeIn>
        <Text style={{
          color: COLORS.purple,
          fontSize: 11,
          fontWeight: '800',
          letterSpacing: 1
        }}>
          YOUR LEARNING CALENDAR
        </Text>

        <Heading
          title="My Sessions"
          subtitle="Your confirmed skill exchange meetings."
        />
      </FadeIn>

      {sessions.length === 0 ? (
        <View style={{
          backgroundColor: COLORS.lavender,
          borderRadius: 20,
          padding: 28,
          alignItems: 'center',
          marginTop: 20
        }}>
          <Text style={{ fontSize: 36 }}>📅</Text>

          <Text style={{
            color: COLORS.dark,
            fontWeight: '900',
            fontSize: 16,
            marginTop: 12
          }}>
            No sessions yet
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            textAlign: 'center',
            marginTop: 6
          }}>
            Accept a request and schedule your first session.
          </Text>
        </View>
      ) : (
        sessions.map((item, index) => (
          <FadeIn key={item.id} delay={index * 80}>
            <View style={{
              backgroundColor: COLORS.white,
              borderRadius: 20,
              padding: 17,
              marginTop: 15,
              borderWidth: 1,
              borderColor: COLORS.line
            }}>

              <View style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <Text style={{
                  color: COLORS.dark,
                  fontSize: 16,
                  fontWeight: '900'
                }}>
                  {item.skill}
                </Text>

                <Text style={{
                  color: item.status === 'Completed'
                    ? '#3D9870'
                    : item.status === 'Cancelled'
                    ? '#C65D55'
                    : COLORS.purple,
                  fontSize: 10,
                  fontWeight: '900'
                }}>
                  {(item.status || 'Confirmed').toUpperCase()}
                </Text>
              </View>

              <Text style={{
                color: COLORS.muted,
                fontSize: 12,
                marginTop: 9
              }}>
                With {item.name}
              </Text>

              <View style={{
                backgroundColor: COLORS.cream,
                borderRadius: 13,
                padding: 13,
                marginTop: 14
              }}>
                <Text style={styles.detail}>
                  📅 Date: {item.day ? `${item.day}, ` : ''}{item.date}
                </Text>

                <Text style={styles.detail}>
                  🕒 Time: {item.time}
                </Text>

                <Text style={styles.detail}>
                  ⏱ Duration: {item.duration}
                </Text>

                <Text style={styles.detail}>
                  💻 Type: {item.sessionType}
                </Text>
              </View>

              {item.notes ? (
                <Text style={{
                  color: COLORS.muted,
                  fontSize: 12,
                  marginTop: 12
                }}>
                  Notes: {item.notes}
                </Text>
              ) : null}

              {/* Give Feedback Button */}
              {item.status === 'Completed' && (
                <TouchableOpacity
                  onPress={() => router.push({
                    pathname: '/feedback',
                    params: {
                      name: item.name,
                      skill: item.skill,
                      initials: item.initials || '',
                      sessionId: String(item.id),
                    }
                  })}
                  style={{
                    backgroundColor: COLORS.purple,
                    borderRadius: 12,
                    padding: 13,
                    alignItems: 'center',
                    marginTop: 16
                  }}
                >
                  <Text style={{
                    color: COLORS.white,
                    fontSize: 12,
                    fontWeight: '900'
                  }}>
                    ⭐ Give Feedback →
                  </Text>
                </TouchableOpacity>
              )}

            </View>
          </FadeIn>
        ))
      )}
    </Screen>
  );
}

const styles = {
  detail: {
    color: COLORS.dark,
    fontSize: 12,
    fontWeight: '700',
    marginVertical: 4,
  },
};
