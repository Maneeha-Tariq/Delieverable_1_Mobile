
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, PrimaryButton
} from '../components/UI';
import { COLORS } from '../constants/theme';

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <Screen>
      <FadeIn>
        <View style={{
          alignItems: 'center',
          marginTop: 35,
          marginBottom: 35
        }}>
          <View style={{
            width: 75,
            height: 75,
            backgroundColor: COLORS.lavender,
            borderRadius: 23,
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Text style={{
              color: COLORS.purple,
              fontSize: 42,
              fontWeight: '900'
            }}>
              S
            </Text>
          </View>

          <Text style={{
            color: COLORS.dark,
            fontSize: 27,
            fontWeight: '900',
            marginTop: 17
          }}>
            Welcome Back!
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 13,
            marginTop: 7
          }}>
            Sign in to continue your learning journey.
          </Text>
        </View>
      </FadeIn>

      <FadeIn delay={100}>
        <Text style={{
          color: COLORS.dark,
          fontWeight: '800',
          fontSize: 13,
          marginBottom: 9
        }}>
          Email Address
        </Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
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
            marginBottom: 20
          }}
        />

        <Text style={{
          color: COLORS.dark,
          fontWeight: '800',
          fontSize: 13,
          marginBottom: 9
        }}>
          Password
        </Text>

        <View style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: COLORS.white,
          borderWidth: 1,
          borderColor: COLORS.line,
          borderRadius: 14,
          paddingHorizontal: 15,
          marginBottom: 12
        }}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Enter your password"
            placeholderTextColor={COLORS.muted}
            secureTextEntry={!showPassword}
            style={{
              flex: 1,
              paddingVertical: 16,
              color: COLORS.ink
            }}
          />

          <Text
            onPress={() => setShowPassword(!showPassword)}
            style={{
              color: COLORS.purple,
              fontSize: 11,
              fontWeight: '800'
            }}
          >
            {showPassword ? 'HIDE' : 'SHOW'}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => router.push('/forgot-password')}
          style={{ alignSelf: 'flex-end', marginBottom: 23 }}
        >
          <Text style={{
            color: COLORS.purple,
            fontSize: 12,
            fontWeight: '800'
          }}>
            Forgot Password?
          </Text>
        </TouchableOpacity>

        <PrimaryButton
          title="Login  →"
          onPress={() => router.replace('/(tabs)')}
        />

        <View style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 24
        }}>
          <Text style={{
            color: COLORS.muted,
            fontSize: 12
          }}>
            Don't have an account?{' '}
          </Text>

          <Text
            onPress={() => router.push('/signup')}
            style={{
              color: COLORS.purple,
              fontWeight: '900',
              fontSize: 12
            }}
          >
            Sign Up
          </Text>
        </View>
      </FadeIn>
    </Screen>
  );
}
