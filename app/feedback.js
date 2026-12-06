
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  Heading,
  Avatar,
} from '../components/UI';

import { COLORS } from '../constants/theme';

export default function Feedback() {
  const router = useRouter();

  const [rating, setRating] = useState(0);
  const [review, setReview] = useState('');

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <FadeIn>

          {/* Back Button */}
          <TouchableOpacity
            onPress={() => router.back()}
            style={{ marginBottom: 20 }}
          >
            <Text style={{
              color: COLORS.purple,
              fontWeight: '800',
              fontSize: 13,
            }}>
              ← Back
            </Text>
          </TouchableOpacity>

          {/* Header */}
          <Text style={{
            color: COLORS.purple,
            fontSize: 10,
            fontWeight: '900',
            letterSpacing: 1.5,
          }}>
            SHARE YOUR EXPERIENCE
          </Text>

          <Heading
            title="Session Feedback"
            subtitle="Your feedback helps make our community better."
          />

          {/* Partner Card */}
          <View style={{
            backgroundColor: COLORS.white,
            borderRadius: 20,
            padding: 18,
            marginTop: 18,
            alignItems: 'center',
            borderWidth: 1,
            borderColor: COLORS.line,
          }}>
            <Avatar
              initials="AK"
              size={65}
              backgroundColor={COLORS.lavender}
            />

            <Text style={{
              color: COLORS.dark,
              fontSize: 17,
              fontWeight: '900',
              marginTop: 12,
            }}>
              Ayesha Khan
            </Text>

            <Text style={{
              color: COLORS.purple,
              fontSize: 12,
              fontWeight: '700',
              marginTop: 5,
            }}>
              UI/UX Design
            </Text>

            <View style={{
              backgroundColor: '#E7F5EC',
              paddingHorizontal: 13,
              paddingVertical: 7,
              borderRadius: 20,
              marginTop: 12,
            }}>
              <Text style={{
                color: '#3D9870',
                fontSize: 10,
                fontWeight: '900',
              }}>
                ✓ SESSION COMPLETED
              </Text>
            </View>
          </View>

          {/* Rating */}
          <View style={{ marginTop: 27 }}>
            <Text style={{
              color: COLORS.dark,
              fontSize: 16,
              fontWeight: '900',
              textAlign: 'center',
            }}>
              How was your session?
            </Text>

            <Text style={{
              color: COLORS.muted,
              fontSize: 11,
              textAlign: 'center',
              marginTop: 7,
            }}>
              Rate your experience with Ayesha
            </Text>

            <View style={{
              flexDirection: 'row',
              justifyContent: 'center',
              marginTop: 17,
              gap: 10,
            }}>
              {[1, 2, 3, 4, 5].map(star => (
                <TouchableOpacity
                  key={star}
                  onPress={() => setRating(star)}
                >
                  <Text style={{
                    fontSize: 35,
                    color: star <= rating
                      ? '#E6A34D'
                      : '#D9D4CE',
                  }}>
                    ★
                  </Text>
                </TouchableOpacity>
              ))}
            </View>

            <Text style={{
              textAlign: 'center',
              color: COLORS.purple,
              fontWeight: '800',
              fontSize: 12,
              marginTop: 8,
            }}>
              {rating === 0
                ? 'Tap a star to rate'
                : `${rating} out of 5 stars`}
            </Text>
          </View>

          {/* Review */}
          <View style={{ marginTop: 28 }}>
            <Text style={{
              color: COLORS.dark,
              fontSize: 15,
              fontWeight: '900',
            }}>
              Write a Review
            </Text>

            <Text style={{
              color: COLORS.muted,
              fontSize: 11,
              marginTop: 5,
              marginBottom: 12,
            }}>
              Tell others about your learning experience.
            </Text>

            <TextInput
              value={review}
              onChangeText={setReview}
              placeholder="What did you learn? How was your partner?"
              placeholderTextColor={COLORS.muted}
              multiline
              textAlignVertical="top"
              style={{
                backgroundColor: COLORS.white,
                borderRadius: 15,
                borderWidth: 1,
                borderColor: COLORS.line,
                minHeight: 125,
                padding: 15,
                fontSize: 12,
                color: COLORS.dark,
              }}
            />
          </View>

          {/* Feedback Tips */}
          <View style={{
            backgroundColor: COLORS.lavender,
            borderRadius: 15,
            padding: 15,
            marginTop: 20,
          }}>
            <Text style={{
              color: COLORS.purple,
              fontSize: 12,
              fontWeight: '900',
            }}>
              ✨ Helpful Feedback Tips
            </Text>

            <Text style={{
              color: COLORS.dark,
              fontSize: 11,
              lineHeight: 19,
              marginTop: 8,
            }}>
              • Mention what you learned.
              {'\n'}• Share what went well.
              {'\n'}• Be kind and constructive.
            </Text>
          </View>

          {/* Submit Button - Static UI */}
          <TouchableOpacity
            style={{
              backgroundColor: COLORS.purple,
              borderRadius: 15,
              padding: 16,
              alignItems: 'center',
              marginTop: 23,
              marginBottom: 30,
            }}
          >
            <Text style={{
              color: COLORS.white,
              fontWeight: '900',
              fontSize: 14,
            }}>
              Submit Feedback →
            </Text>
          </TouchableOpacity>

        </FadeIn>
      </ScrollView>
    </Screen>
  );
}
