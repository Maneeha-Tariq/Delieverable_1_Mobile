
import React, { useState } from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  Heading,
  Avatar,
} from '../../components/UI';

import { COLORS } from '../../constants/theme';
import { useSkillSwap } from '../context/SkillSwapContext';

export default function Requests() {
  const router = useRouter();

  const {
    requests,
    acceptRequest,
    declineRequest,
  } = useSkillSwap();

  const [activeTab, setActiveTab] = useState('Incoming');

  const filteredRequests = requests.filter(
    item => item.type === activeTab
  );

  const statusColor = (status) => {
    if (status === 'Accepted' || status === 'Scheduled') {
      return '#3D9870';
    }

    if (status === 'Rejected') {
      return '#C65D55';
    }

    return COLORS.purple;
  };

  const openScheduler = (item) => {
    router.push({
      pathname: '/session-schedule',
      params: {
        requestId: String(item.id),
        name: item.name,
        skill: item.skill,
        initials: item.initials,
      },
    });
  };

  return (
    <Screen>
      <FadeIn>
        <Text style={{
          color: COLORS.purple,
          fontSize: 11,
          fontWeight: '800',
          letterSpacing: 1,
        }}>
          BUILD CONNECTIONS
        </Text>

        <Heading
          title="Requests"
          subtitle="Manage your skill exchange invitations."
        />
      </FadeIn>

      {/* Incoming / Sent Tabs */}
      <FadeIn delay={100}>
        <View style={{
          flexDirection: 'row',
          backgroundColor: COLORS.lavender,
          borderRadius: 15,
          padding: 5,
          marginBottom: 23,
        }}>
          {['Incoming', 'Sent'].map(tab => (
            <TouchableOpacity
              key={tab}
              onPress={() => setActiveTab(tab)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 11,
                alignItems: 'center',
                backgroundColor:
                  activeTab === tab
                    ? COLORS.white
                    : 'transparent',
              }}
            >
              <Text style={{
                color:
                  activeTab === tab
                    ? COLORS.purple
                    : COLORS.muted,
                fontWeight: '800',
                fontSize: 13,
              }}>
                {tab}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </FadeIn>

      {/* Request Cards */}
      {filteredRequests.length > 0 ? (
        filteredRequests.map((item, index) => (
          <FadeIn key={item.id} delay={150 + index * 80}>
            <View style={{
              backgroundColor: COLORS.white,
              borderRadius: 20,
              padding: 16,
              marginBottom: 14,
              borderWidth: 1,
              borderColor: COLORS.line,
            }}>

              {/* Partner Information */}
              <View style={{
                flexDirection: 'row',
                alignItems: 'center',
              }}>
                <Avatar
                  initials={item.initials}
                  size={48}
                  backgroundColor={item.color || COLORS.lavender}
                />

                <View style={{
                  flex: 1,
                  marginLeft: 12,
                }}>
                  <Text style={{
                    color: COLORS.dark,
                    fontSize: 14,
                    fontWeight: '900',
                  }}>
                    {item.name}
                  </Text>

                  <Text style={{
                    color: COLORS.purple,
                    fontSize: 11,
                    marginTop: 4,
                    fontWeight: '700',
                  }}>
                    {item.skill}
                  </Text>
                </View>

                <Text style={{
                  color: COLORS.muted,
                  fontSize: 10,
                }}>
                  {item.type}
                </Text>
              </View>

              {/* Message */}
              <Text style={{
                color: COLORS.muted,
                fontSize: 12,
                lineHeight: 19,
                marginTop: 14,
              }}>
                "{item.message}"
              </Text>

              {/* Request Status */}
              <View style={{
                marginTop: 14,
                backgroundColor: COLORS.cream,
                padding: 10,
                borderRadius: 10,
              }}>
                <Text style={{
                  color: statusColor(item.status),
                  fontSize: 12,
                  fontWeight: '900',
                }}>
                  Status: {item.status || 'Pending'}
                </Text>
              </View>

              {/* Accept and Reject */}
              {item.type === 'Incoming' &&
                (!item.status || item.status === 'Pending') && (
                  <View style={{
                    flexDirection: 'row',
                    gap: 10,
                    marginTop: 15,
                  }}>
                    <TouchableOpacity
                      onPress={() => acceptRequest(item.id)}
                      style={{
                        flex: 1,
                        backgroundColor: COLORS.purple,
                        borderRadius: 12,
                        padding: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{
                        color: COLORS.white,
                        fontWeight: '800',
                        fontSize: 12,
                      }}>
                        Accept
                      </Text>
                    </TouchableOpacity>

                    <TouchableOpacity
                      onPress={() => declineRequest(item.id)}
                      style={{
                        flex: 1,
                        backgroundColor: COLORS.lavender,
                        borderRadius: 12,
                        padding: 12,
                        alignItems: 'center',
                      }}
                    >
                      <Text style={{
                        color: COLORS.purple,
                        fontWeight: '800',
                        fontSize: 12,
                      }}>
                        Reject
                      </Text>
                    </TouchableOpacity>
                  </View>
                )}

              {/* Schedule Session after acceptance */}
              {item.type === 'Incoming' &&
                item.status === 'Accepted' && (
                  <TouchableOpacity
                    onPress={() => openScheduler(item)}
                    style={{
                      backgroundColor: COLORS.purple,
                      borderRadius: 12,
                      padding: 13,
                      alignItems: 'center',
                      marginTop: 15,
                    }}
                  >
                    <Text style={{
                      color: COLORS.white,
                      fontWeight: '900',
                      fontSize: 13,
                    }}>
                      📅 Schedule Session →
                    </Text>
                  </TouchableOpacity>
                )}

              {/* Scheduled Confirmation */}
              {item.status === 'Scheduled' && (
                <View style={{
                  marginTop: 14,
                  padding: 12,
                  backgroundColor: '#E7F5EC',
                  borderRadius: 12,
                }}>
                  <Text style={{
                    color: '#3D9870',
                    fontWeight: '900',
                    fontSize: 12,
                  }}>
                    ✓ Session successfully scheduled!
                  </Text>
                </View>
              )}

              {/* Rejected Message */}
              {item.status === 'Rejected' && (
                <Text style={{
                  color: '#C65D55',
                  fontSize: 12,
                  fontWeight: '800',
                  marginTop: 14,
                }}>
                  This request was rejected.
                </Text>
              )}

            </View>
          </FadeIn>
        ))
      ) : (
        <View style={{
          alignItems: 'center',
          backgroundColor: COLORS.lavender,
          borderRadius: 20,
          padding: 28,
        }}>
          <Text style={{ fontSize: 32 }}>✧</Text>

          <Text style={{
            color: COLORS.dark,
            fontWeight: '900',
            fontSize: 16,
            marginTop: 10,
          }}>
            No {activeTab.toLowerCase()} requests
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            marginTop: 5,
            textAlign: 'center',
          }}>
            Your requests will appear here.
          </Text>
        </View>
      )}
    </Screen>
  );
}
