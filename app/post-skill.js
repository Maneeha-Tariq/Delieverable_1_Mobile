
import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import {
  Screen, FadeIn, Heading, PrimaryButton
} from '../components/UI';
import { COLORS } from '../constants/theme';

const categories = [
  'Design', 'Development', 'Creative', 'Communication'
];

export default function PostSkill() {
  const router = useRouter();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Design');
  const [level, setLevel] = useState('Intermediate');

  const Field = ({ label, value, onChangeText, placeholder, multiline }) => (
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
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={{
          backgroundColor: COLORS.white,
          borderWidth: 1,
          borderColor: COLORS.line,
          borderRadius: 14,
          padding: 15,
          minHeight: multiline ? 115 : 50,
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
          title="Share a Skill"
          subtitle="Teach something you know and help another student grow."
        />
      </FadeIn>

      <FadeIn delay={100}>
        <View style={{
          backgroundColor: COLORS.lavender,
          borderRadius: 18,
          padding: 17,
          marginBottom: 23
        }}>
          <Text style={{
            color: COLORS.dark,
            fontWeight: '900',
            fontSize: 14
          }}>
            ✨ Your knowledge has value
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            lineHeight: 19,
            marginTop: 6
          }}>
            Add details about what you can teach to connect with interested learners.
          </Text>
        </View>
      </FadeIn>

      <FadeIn delay={150}>
        <Field
          label="Skill title"
          value={title}
          onChangeText={setTitle}
          placeholder="e.g. UI/UX Design"
        />

        <Text style={{
          color: COLORS.dark,
          fontSize: 13,
          fontWeight: '800',
          marginBottom: 10
        }}>
          Choose category
        </Text>

        <View style={{
          flexDirection: 'row',
          flexWrap: 'wrap',
          gap: 9,
          marginBottom: 20
        }}>
          {categories.map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => setCategory(item)}
              style={{
                paddingHorizontal: 14,
                paddingVertical: 10,
                borderRadius: 20,
                backgroundColor:
                  category === item ? COLORS.purple : COLORS.lavender
              }}
            >
              <Text style={{
                color: category === item ? COLORS.white : COLORS.purple,
                fontSize: 11,
                fontWeight: '800'
              }}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Field
          label="Description"
          value={description}
          onChangeText={setDescription}
          placeholder="What will students learn from you?"
          multiline
        />

        <Text style={{
          color: COLORS.dark,
          fontSize: 13,
          fontWeight: '800',
          marginBottom: 10
        }}>
          Your experience level
        </Text>

        <View style={{
          flexDirection: 'row',
          gap: 9,
          marginBottom: 25
        }}>
          {['Beginner', 'Intermediate', 'Expert'].map(item => (
            <TouchableOpacity
              key={item}
              onPress={() => setLevel(item)}
              style={{
                flex: 1,
                paddingVertical: 12,
                borderRadius: 12,
                alignItems: 'center',
                backgroundColor:
                  level === item ? COLORS.mint : COLORS.white,
                borderWidth: 1,
                borderColor:
                  level === item ? COLORS.purple : COLORS.line
              }}
            >
              <Text style={{
                color: COLORS.dark,
                fontSize: 10,
                fontWeight: '800'
              }}>
                {item}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <PrimaryButton
          title="Publish Skill  →"
          onPress={() => router.back()}
        />

        <Text style={{
          color: COLORS.muted,
          fontSize: 11,
          textAlign: 'center',
          marginTop: 12
        }}>
          Demo form — details are not saved to a database.
        </Text>
      </FadeIn>
    </Screen>
  );
}
