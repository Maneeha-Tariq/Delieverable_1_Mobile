
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  ScrollView,
  ImageBackground,
  Pressable,
} from 'react-native';
import { useRouter } from 'expo-router';

import {
  Screen,
  FadeIn,
  Heading,
  Pill,
} from '../../components/UI';

import { COLORS } from '../../constants/theme';
import { skills } from '../../constants/data';

const categories = [
  'All',
  'Design',
  'Development',
  'Creative',
  'Personal growth',
  'Communication',
  'Business',
];

export default function Explore() {
  const router = useRouter();

  const [selected, setSelected] = useState('All');
  const [search, setSearch] = useState('');

  // Use the existing 9 skills from data.js
  const allSkills = skills;

  // Search and category filtering
  const filteredSkills = allSkills.filter(item => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      item.title.toLowerCase().includes(searchText) ||
      item.category.toLowerCase().includes(searchText) ||
      item.owner.toLowerCase().includes(searchText);

    const matchesCategory =
      selected === 'All' || item.category === selected;

    return matchesSearch && matchesCategory;
  });

  return (
    <Screen>
      {/* Heading */}
      <FadeIn>
        <Text
          style={{
            color: COLORS.purple,
            fontSize: 11,
            fontWeight: '800',
            letterSpacing: 1.5,
            marginBottom: 8,
          }}
        >
          FIND YOUR NEXT SKILL
        </Text>

        <Heading
          title="Explore"
          subtitle="Discover something new to learn today."
        />
      </FadeIn>

      {/* Search Bar */}
      <FadeIn delay={80}>
        <View
          style={{
            backgroundColor: COLORS.white,
            borderRadius: 16,
            borderWidth: 1,
            borderColor: COLORS.line,
            paddingHorizontal: 15,
            marginTop: 18,
            marginBottom: 22,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 20, color: COLORS.muted }}>
            ⌕
          </Text>

          <TextInput
            placeholder="Search skills or people..."
            placeholderTextColor={COLORS.muted}
            value={search}
            onChangeText={setSearch}
            style={{
              flex: 1,
              paddingVertical: 15,
              paddingHorizontal: 10,
              color: COLORS.ink,
              fontSize: 14,
            }}
          />

          {search.length > 0 && (
            <Pressable onPress={() => setSearch('')}>
              <Text style={{ color: COLORS.muted, fontSize: 18 }}>
                ×
              </Text>
            </Pressable>
          )}
        </View>
      </FadeIn>

      {/* Categories */}
      <FadeIn delay={130}>
        <Text
          style={{
            color: COLORS.dark,
            fontSize: 15,
            fontWeight: '800',
            marginBottom: 12,
          }}
        >
          Categories
        </Text>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={{ marginBottom: 22 }}
        >
          {categories.map(category => (
            <Pill
              key={category}
              label={category}
              active={selected === category}
              onPress={() => setSelected(category)}
            />
          ))}
        </ScrollView>
      </FadeIn>

      {/* Results Heading */}
      <FadeIn delay={170}>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 15,
          }}
        >
          <Text
            style={{
              color: COLORS.dark,
              fontSize: 17,
              fontWeight: '900',
            }}
          >
            Available skills
          </Text>

          <Text
            style={{
              color: COLORS.muted,
              fontSize: 12,
            }}
          >
            {filteredSkills.length} found
          </Text>
        </View>
      </FadeIn>

      {/* Skills Grid */}
      {filteredSkills.length > 0 ? (
        <View
          style={{
            flexDirection: 'row',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
          }}
        >
          {filteredSkills.map((item, index) => (
            <View
              key={item.id}
              style={{
                width: '48%',
                marginBottom: 18,
              }}
            >
              <FadeIn delay={200 + index * 50}>
                <Pressable
                  onPress={() => router.push(`/skill/${item.id}`)}
                  style={{
                    backgroundColor: COLORS.white,
                    borderRadius: 18,
                    overflow: 'hidden',
                    borderWidth: 1,
                    borderColor: COLORS.line,
                  }}
                >
                  {/* Full Background Image */}
                  <ImageBackground
                    source={{ uri: item.image }}
                    resizeMode="cover"
                    style={{
                      height: 155,
                      justifyContent: 'flex-end',
                    }}
                  >
                    {/* Dark Bottom Overlay */}
                    <View
                      style={{
                        backgroundColor: 'rgba(25, 20, 18, 0.58)',
                        padding: 11,
                      }}
                    >
                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontSize: 10,
                          fontWeight: '700',
                          marginBottom: 5,
                        }}
                        numberOfLines={1}
                      >
                        {item.category}
                      </Text>

                      <Text
                        style={{
                          color: '#FFFFFF',
                          fontSize: 15,
                          fontWeight: '900',
                        }}
                        numberOfLines={2}
                      >
                        {item.title}
                      </Text>
                    </View>
                  </ImageBackground>

                  {/* Card Details */}
                  <View style={{ padding: 11 }}>
                    <Text
                      style={{
                        color: COLORS.dark,
                        fontSize: 12,
                        fontWeight: '800',
                      }}
                      numberOfLines={1}
                    >
                      {item.owner}
                    </Text>

                    <Text
                      style={{
                        color: COLORS.muted,
                        fontSize: 11,
                        marginTop: 5,
                      }}
                      numberOfLines={1}
                    >
                      {item.level}
                    </Text>

                    <View
                      style={{
                        flexDirection: 'row',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginTop: 10,
                      }}
                    >
                      <Text
                        style={{
                          color: COLORS.purple,
                          fontSize: 11,
                          fontWeight: '800',
                        }}
                      >
                        View skill
                      </Text>

                      <Text style={{ color: COLORS.purple }}>
                        →
                      </Text>
                    </View>
                  </View>
                </Pressable>
              </FadeIn>
            </View>
          ))}
        </View>
      ) : (
        /* Empty Search Result */
        <View
          style={{
            backgroundColor: COLORS.lavender,
            borderRadius: 20,
            padding: 25,
            alignItems: 'center',
            marginTop: 10,
          }}
        >
          <Text style={{ fontSize: 32 }}>🔎</Text>

          <Text
            style={{
              color: COLORS.dark,
              fontWeight: '800',
              fontSize: 16,
              marginTop: 10,
            }}
          >
            No skills found
          </Text>

          <Text
            style={{
              color: COLORS.muted,
              fontSize: 12,
              marginTop: 5,
              textAlign: 'center',
            }}
          >
            Try another search or category.
          </Text>

          <Pressable
            onPress={() => {
              setSearch('');
              setSelected('All');
            }}
            style={{
              backgroundColor: COLORS.purple,
              paddingHorizontal: 18,
              paddingVertical: 10,
              borderRadius: 12,
              marginTop: 15,
            }}
          >
            <Text
              style={{
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: '800',
              }}
            >
              Clear filters
            </Text>
          </Pressable>
        </View>
      )}
    </Screen>
  );
}
