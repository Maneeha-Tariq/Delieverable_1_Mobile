
import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity
} from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, PrimaryButton
} from '../components/UI';
import { COLORS } from '../constants/theme';

 const Field = ({
    label,
    value,
    onChangeText,
    placeholder,
    secureTextEntry,
    keyboardType
  }) => (
    <View style={{ marginBottom: 16 }}>
      <Text style={{
        color: COLORS.dark,
        fontWeight: '800',
        fontSize: 13,
        marginBottom: 9
      }}>
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        secureTextEntry={secureTextEntry}
        keyboardType={keyboardType}
        autoCapitalize="none"
        style={{
          backgroundColor: COLORS.white,
          borderWidth: 1,
          borderColor: COLORS.line,
          borderRadius: 14,
          padding: 15,
          color: COLORS.ink
        }}
      />
    </View>
  );
export default function Signup() {
  const router = useRouter();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

 

  return (
    <Screen>
      <FadeIn>
        <View style={{
          alignItems: 'center',
          marginTop: 15,
          marginBottom: 28
        }}>
          <View style={{
            width: 65,
            height: 65,
            backgroundColor: COLORS.lavender,
            borderRadius: 21,
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Text style={{
              color: COLORS.purple,
              fontSize: 36,
              fontWeight: '900'
            }}>
              S
            </Text>
          </View>

          <Text style={{
            color: COLORS.dark,
            fontSize: 25,
            fontWeight: '900',
            marginTop: 14
          }}>
            Create Account
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            marginTop: 6
          }}>
            Join SkillSwap and start sharing your skills.
          </Text>
        </View>
      </FadeIn>

      <FadeIn delay={100}>
        <Field
          label="Full Name"
          value={name}
          onChangeText={setName}
          placeholder="Enter your full name"
        />

        <Field
          label="Email Address"
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your email"
          keyboardType="email-address"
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
          marginBottom: 16
        }}>
          <TextInput
            value={password}
            onChangeText={setPassword}
            placeholder="Create a password"
            placeholderTextColor={COLORS.muted}
            secureTextEntry={!showPassword}
            style={{
              flex: 1,
              paddingVertical: 15,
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

        <Field
          label="Confirm Password"
          value={confirmPassword}
          onChangeText={setConfirmPassword}
          placeholder="Enter password again"
          secureTextEntry={!showPassword}
        />

        <PrimaryButton
          title="Create Account  →"
          onPress={() => router.replace('/(tabs)')}
        />

        <View style={{
          flexDirection: 'row',
          justifyContent: 'center',
          marginTop: 22
        }}>
          <Text style={{
            color: COLORS.muted,
            fontSize: 12
          }}>
            Already have an account?{' '}
          </Text>

          <Text
            onPress={() => router.push('/login')}
            style={{
              color: COLORS.purple,
              fontWeight: '900',
              fontSize: 12
            }}
          >
            Login
          </Text>
        </View>
      </FadeIn>
    </Screen>
  );
}
