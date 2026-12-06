
import React, { useState } from 'react';
import { View, Text, TextInput } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, Heading, Avatar, PrimaryButton
} from '../components/UI';
import { COLORS } from '../constants/theme';

export default function EditProfile() {
  const router = useRouter();

  const [name, setName] = useState('Maneeha Tariq');
  const [email, setEmail] = useState('maneeha@example.com');
  const [department, setDepartment] = useState('Software Engineering');
  const [bio, setBio] = useState(
    'Passionate about design, technology and learning new skills.'
  );

  const Field = ({ label, value, onChangeText, multiline }) => (
    <View style={{ marginBottom: 18 }}>
      <Text style={{
        color: COLORS.dark,
        fontSize: 13,
        fontWeight: '800',
        marginBottom: 9
      }}>
        {label}
      </Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={{
          backgroundColor: COLORS.white,
          borderWidth: 1,
          borderColor: COLORS.line,
          borderRadius: 14,
          padding: 15,
          minHeight: multiline ? 105 : 50,
          color: COLORS.ink
        }}
      />
    </View>
  );

  return (
    <Screen>
      <FadeIn>
        <Text
          onPress={() => router.back()}
          style={{
            color: COLORS.purple,
            fontWeight: '800',
            marginBottom: 22
          }}
        >
          ←  Back
        </Text>

        <Heading
          title="Edit Profile"
          subtitle="Keep your information up to date."
        />
      </FadeIn>

      <FadeIn delay={100}>
        <View style={{
          alignItems: 'center',
          marginBottom: 25
        }}>
          <Avatar initials="MT" size={85} />

          <Text style={{
            color: COLORS.purple,
            fontWeight: '800',
            fontSize: 12,
            marginTop: 12
          }}>
            Change profile photo
          </Text>
        </View>
      </FadeIn>

      <FadeIn delay={150}>
        <Field
          label="Full Name"
          value={name}
          onChangeText={setName}
        />

        <Field
          label="Email Address"
          value={email}
          onChangeText={setEmail}
        />

        <Field
          label="Department"
          value={department}
          onChangeText={setDepartment}
        />

        <Field
          label="About Me"
          value={bio}
          onChangeText={setBio}
          multiline
        />

        <PrimaryButton
          title="Save Changes  ✓"
          onPress={() => router.back()}
        />

        <Text style={{
          color: COLORS.muted,
          fontSize: 11,
          textAlign: 'center',
          marginTop: 12
        }}>
          Demo only — profile changes are not permanently saved.
        </Text>
      </FadeIn>
    </Screen>
  );
}
