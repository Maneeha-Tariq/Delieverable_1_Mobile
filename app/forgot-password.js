
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  PrimaryButton
} from '../components/UI';

import { COLORS } from '../constants/theme';

export default function ForgotPassword() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleReset = () => {
    if (!email.trim()) {
      alert('Please enter your email address.');
      return;
    }

    if (!email.includes('@') || !email.includes('.')) {
      alert('Please enter a valid email address.');
      return;
    }

    setSubmitted(true);
  };

  return (
    <Screen>

      {/* Back Button */}
      <TouchableOpacity
        onPress={() => router.back()}
        style={{ marginTop: 10, marginBottom: 30 }}
      >
        <Text style={{
          color: COLORS.purple,
          fontSize: 14,
          fontWeight: '800'
        }}>
          ← Back to Login
        </Text>
      </TouchableOpacity>

      {!submitted ? (

        <FadeIn>
          {/* Icon */}
          <View style={{
            width: 85,
            height: 85,
            borderRadius: 28,
            backgroundColor: COLORS.lavender,
            alignItems: 'center',
            justifyContent: 'center',
            alignSelf: 'center',
            marginBottom: 25
          }}>
            <Text style={{ fontSize: 38 }}>
              🔐
            </Text>
          </View>

          {/* Heading */}
          <Text style={{
            fontSize: 27,
            fontWeight: '900',
            color: COLORS.dark,
            textAlign: 'center'
          }}>
            Forgot Password?
          </Text>

          <Text style={{
            fontSize: 13,
            color: COLORS.muted,
            textAlign: 'center',
            lineHeight: 21,
            marginTop: 12,
            marginBottom: 35,
            paddingHorizontal: 10
          }}>
            No worries! Enter your registered email
            address and we'll help you reset your password.
          </Text>

          {/* Email Field */}
          <Text style={{
            color: COLORS.dark,
            fontSize: 13,
            fontWeight: '800',
            marginBottom: 9
          }}>
            Email Address
          </Text>

          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="Enter your email address"
            placeholderTextColor={COLORS.muted}
            keyboardType="email-address"
            autoCapitalize="none"
            style={{
              backgroundColor: COLORS.white,
              borderWidth: 1,
              borderColor: COLORS.line,
              borderRadius: 14,
              padding: 16,
              color: COLORS.ink,
              marginBottom: 22
            }}
          />

          <PrimaryButton
            title="Reset Password  →"
            onPress={handleReset}
          />

          <Text
            onPress={() => router.push('/signup')}
            style={{
              textAlign: 'center',
              color: COLORS.purple,
              fontWeight: '800',
              marginTop: 25,
              fontSize: 13
            }}
          >
            Don't have an account? Sign Up
          </Text>
        </FadeIn>

      ) : (

        <FadeIn>
          <View style={{
            alignItems: 'center',
            marginTop: 55
          }}>
            <Text style={{ fontSize: 65 }}>
              ✉️
            </Text>

            <Text style={{
              color: COLORS.dark,
              fontSize: 25,
              fontWeight: '900',
              marginTop: 20
            }}>
              Check Your Email!
            </Text>

            <Text style={{
              color: COLORS.muted,
              fontSize: 13,
              textAlign: 'center',
              lineHeight: 22,
              marginTop: 12
            }}>
              If this were connected to a backend,
              password reset instructions would be
              sent to {email}.
            </Text>

            <View style={{ width: '100%', marginTop: 30 }}>
              <PrimaryButton
                title="Back to Login"
                onPress={() => router.replace('/login')}
              />
            </View>
          </View>
        </FadeIn>

      )}

    </Screen>
  );
}
