
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';

import { useLocalSearchParams, useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  Heading,
  Avatar,
} from '../components/UI';

import { COLORS } from '../constants/theme';
import { useSkillSwap } from './context/SkillSwapContext';

export default function SessionSchedule() {
  const router = useRouter();

  const { requestId, name, skill, initials } =
    useLocalSearchParams();

  const { requests, scheduleSession } = useSkillSwap();

  const acceptedRequest = requests.find(
    item => item.id === String(requestId)
  );

  const partnerName = acceptedRequest?.name || name || 'Skill Partner';
  const partnerSkill = acceptedRequest?.skill || skill || 'Skill Exchange';
  const partnerInitials = acceptedRequest?.initials || initials || 'SP';

  const [selectedDate, setSelectedDate] = useState('09');
  const [selectedDay, setSelectedDay] = useState('WED');
  const [selectedTime, setSelectedTime] = useState('10:30 AM');
  const [duration, setDuration] = useState('60 minutes');
  const [sessionType, setSessionType] = useState('Online');
  const [notes, setNotes] = useState('');

  const dates = [
    { day: 'MON', date: '07' },
    { day: 'TUE', date: '08' },
    { day: 'WED', date: '09' },
    { day: 'THU', date: '10' },
    { day: 'FRI', date: '11' },
    { day: 'SAT', date: '12' },
  ];

  const times = [
    '09:00 AM',
    '10:30 AM',
    '12:00 PM',
    '02:00 PM',
    '04:00 PM',
    '06:00 PM',
  ];

  const durations = [
    '30 minutes',
    '45 minutes',
    '60 minutes',
  ];

  const types = ['Online', 'In Person'];

  const confirmSession = () => {
    if (!requestId) {
      Alert.alert(
        'Request Missing',
        'Please open scheduling from an accepted request.'
      );
      return;
    }

    if (!acceptedRequest || acceptedRequest.status !== 'Accepted') {
      Alert.alert(
        'Request Not Accepted',
        'You can only schedule a session after accepting the request.'
      );
      return;
    }

    scheduleSession(String(requestId), {
      name: partnerName,
      initials: partnerInitials,
      skill: partnerSkill,
      date: selectedDate,
      day: selectedDay,
      time: selectedTime,
      duration,
      sessionType,
      notes,
    });

    Alert.alert(
      'Session Confirmed!',
      `Your session with ${partnerName} has been scheduled.`,
      [
        {
          text: 'View My Sessions',
          onPress: () => router.replace('/(tabs)/sessions'),
        },
      ]
    );
  };

  const SectionTitle = ({ title, subtitle }) => (
    <View style={{ marginTop: 24, marginBottom: 12 }}>
      <Text style={{
        color: COLORS.dark,
        fontSize: 15,
        fontWeight: '900',
      }}>
        {title}
      </Text>

      {subtitle && (
        <Text style={{
          color: COLORS.muted,
          fontSize: 11,
          marginTop: 4,
        }}>
          {subtitle}
        </Text>
      )}
    </View>
  );

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FadeIn>
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ marginBottom: 18 }}
          >
            <Text style={{
              color: COLORS.purple,
              fontSize: 13,
              fontWeight: '800',
            }}>
              ← Back to Requests
            </Text>
          </TouchableOpacity>

          <Text style={{
            color: COLORS.purple,
            fontSize: 10,
            fontWeight: '900',
            letterSpacing: 1.5,
          }}>
            MAKE IT HAPPEN
          </Text>

          <Heading
            title="Schedule Session"
            subtitle="Choose a convenient time for your skill exchange."
          />

          {/* Partner Card */}
          <View style={{
            backgroundColor: COLORS.white,
            borderRadius: 20,
            padding: 16,
            flexDirection: 'row',
            alignItems: 'center',
            borderWidth: 1,
            borderColor: COLORS.line,
            marginTop: 15,
          }}>
            <Avatar
              initials={partnerInitials}
              size={52}
              backgroundColor={COLORS.lavender}
            />

            <View style={{ marginLeft: 13, flex: 1 }}>
              <Text style={{
                color: COLORS.dark,
                fontSize: 15,
                fontWeight: '900',
              }}>
                {partnerName}
              </Text>

              <Text style={{
                color: COLORS.purple,
                fontSize: 12,
                marginTop: 5,
                fontWeight: '700',
              }}>
                {partnerSkill}
              </Text>

              <Text style={{
                color: '#3D9870',
                fontSize: 10,
                marginTop: 5,
                fontWeight: '800',
              }}>
                ✓ Request Accepted
              </Text>
            </View>
          </View>

          {/* Date Selection */}
          <SectionTitle
            title="Select Date"
            subtitle="Choose your preferred session day"
          />

          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
          }}>
            {dates.map(item => {
              const selected = selectedDate === item.date;

              return (
                <TouchableOpacity
                  key={item.date}
                  onPress={() => {
                    setSelectedDate(item.date);
                    setSelectedDay(item.day);
                  }}
                  style={{
                    width: '15%',
                    paddingVertical: 13,
                    borderRadius: 13,
                    alignItems: 'center',
                    backgroundColor: selected
                      ? COLORS.purple
                      : COLORS.white,
                    borderWidth: 1,
                    borderColor: selected
                      ? COLORS.purple
                      : COLORS.line,
                  }}
                >
                  <Text style={{
                    color: selected ? COLORS.white : COLORS.muted,
                    fontSize: 9,
                    fontWeight: '800',
                  }}>
                    {item.day}
                  </Text>

                  <Text style={{
                    color: selected ? COLORS.white : COLORS.dark,
                    fontSize: 16,
                    fontWeight: '900',
                    marginTop: 7,
                  }}>
                    {item.date}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Time Selection */}
          <SectionTitle
            title="Select Time"
            subtitle="Choose an available time slot"
          />

          <View style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            gap: 10,
          }}>
            {times.map(time => {
              const selected = selectedTime === time;

              return (
                <TouchableOpacity
                  key={time}
                  onPress={() => setSelectedTime(time)}
                  style={{
                    width: '31%',
                    paddingVertical: 13,
                    borderRadius: 11,
                    alignItems: 'center',
                    backgroundColor: selected
                      ? COLORS.purple
                      : COLORS.white,
                    borderWidth: 1,
                    borderColor: selected
                      ? COLORS.purple
                      : COLORS.line,
                  }}
                >
                  <Text style={{
                    color: selected ? COLORS.white : COLORS.dark,
                    fontSize: 10,
                    fontWeight: '800',
                  }}>
                    {time}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Duration */}
          <SectionTitle title="Session Duration" />

          <View style={{
            flexDirection: 'row',
            gap: 9,
          }}>
            {durations.map(item => {
              const selected = duration === item;

              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setDuration(item)}
                  style={{
                    flex: 1,
                    paddingVertical: 13,
                    borderRadius: 11,
                    alignItems: 'center',
                    backgroundColor: selected
                      ? COLORS.purple
                      : COLORS.white,
                    borderWidth: 1,
                    borderColor: selected
                      ? COLORS.purple
                      : COLORS.line,
                  }}
                >
                  <Text style={{
                    color: selected ? COLORS.white : COLORS.dark,
                    fontSize: 10,
                    fontWeight: '800',
                  }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Session Type */}
          <SectionTitle
            title="Session Type"
            subtitle="How would you like to meet?"
          />

          <View style={{
            flexDirection: 'row',
            gap: 12,
          }}>
            {types.map(item => {
              const selected = sessionType === item;

              return (
                <TouchableOpacity
                  key={item}
                  onPress={() => setSessionType(item)}
                  style={{
                    flex: 1,
                    padding: 16,
                    borderRadius: 14,
                    alignItems: 'center',
                    backgroundColor: selected
                      ? COLORS.lavender
                      : COLORS.white,
                    borderWidth: 1,
                    borderColor: selected
                      ? COLORS.purple
                      : COLORS.line,
                  }}
                >
                  <Text style={{ fontSize: 21 }}>
                    {item === 'Online' ? '💻' : '📍'}
                  </Text>

                  <Text style={{
                    color: COLORS.dark,
                    fontSize: 12,
                    fontWeight: '800',
                    marginTop: 7,
                  }}>
                    {item}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* Notes */}
          <SectionTitle
            title="Additional Notes"
            subtitle="Anything you want your partner to know?"
          />

          <TextInput
            value={notes}
            onChangeText={setNotes}
            placeholder="Write a short message..."
            placeholderTextColor={COLORS.muted}
            multiline
            textAlignVertical="top"
            style={{
              backgroundColor: COLORS.white,
              borderWidth: 1,
              borderColor: COLORS.line,
              borderRadius: 14,
              padding: 14,
              minHeight: 95,
              color: COLORS.dark,
              fontSize: 12,
            }}
          />

          {/* Summary */}
          <View style={{
            backgroundColor: COLORS.lavender,
            borderRadius: 16,
            padding: 16,
            marginTop: 22,
          }}>
            <Text style={{
              color: COLORS.purple,
              fontWeight: '900',
              fontSize: 13,
              marginBottom: 10,
            }}>
              SESSION SUMMARY
            </Text>

            <Text style={{ color: COLORS.dark, fontSize: 12, marginBottom: 7 }}>
              👤 Partner: {partnerName}
            </Text>

            <Text style={{ color: COLORS.dark, fontSize: 12, marginBottom: 7 }}>
              📅 Date: {selectedDay}, {selectedDate}
            </Text>

            <Text style={{ color: COLORS.dark, fontSize: 12, marginBottom: 7 }}>
              🕒 Time: {selectedTime}
            </Text>

            <Text style={{ color: COLORS.dark, fontSize: 12, marginBottom: 7 }}>
              ⏱ Duration: {duration}
            </Text>

            <Text style={{ color: COLORS.dark, fontSize: 12 }}>
              📍 Type: {sessionType}
            </Text>
          </View>

          {/* Confirm Button */}
          <TouchableOpacity
            onPress={confirmSession}
            style={{
              backgroundColor: COLORS.purple,
              borderRadius: 15,
              padding: 17,
              alignItems: 'center',
              marginTop: 22,
              marginBottom: 30,
            }}
          >
            <Text style={{
              color: COLORS.white,
              fontSize: 14,
              fontWeight: '900',
            }}>
              Confirm Session →
            </Text>
          </TouchableOpacity>

        </FadeIn>
      </ScrollView>
    </Screen>
  );
}
