
import React, { useEffect, useRef } from 'react';
import { Ionicons } from '@expo/vector-icons';
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  Animated,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';

import { COLORS, SHADOW } from '../constants/theme';

// Fade animation
export function FadeIn({ children, delay = 0, style }) {
  const opacity = useRef(new Animated.Value(0)).current;
  const translate = useRef(new Animated.Value(10)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(opacity, {
        toValue: 1,
        duration: 560,
        delay,
        useNativeDriver: true,
      }),

      Animated.spring(translate, {
        toValue: 0,
        speed: 18,
        bounciness: 2,
        delay,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);

  return (
    <Animated.View
      style={[
        style,
        {
          opacity,
          transform: [{ translateY: translate }],
        },
      ]}
    >
      {children}
    </Animated.View>
  );
}

// Common screen container
export function Screen({ children, style }) {
  return (
    <ScrollView
      showsVerticalScrollIndicator={false}
      contentContainerStyle={[styles.screen, style]}
    >
      {children}
    </ScrollView>
  );
}

// Screen heading
export function Heading({ title, subtitle, right }) {
  return (
    <View style={styles.headingRow}>
      <View style={{ flex: 1 }}>
        <Text style={styles.heading}>{title}</Text>

        {subtitle ? (
          <Text style={styles.subheading}>{subtitle}</Text>
        ) : null}
      </View>

      {right}
    </View>
  );
}

// User avatar
export function Avatar({
  initials = 'MT',
  size = 46,
  color = COLORS.lavender,
}) {
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: color,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <Text
        style={{
          color: COLORS.dark,
          fontWeight: '800',
          fontSize: size * 0.31,
        }}
      >
        {initials}
      </Text>
    </View>
  );
}

// Reusable button
export function PrimaryButton({
  title,
  onPress,
  outline = false,
  small = false,
  style,
}) {
  return (
    <TouchableOpacity
      activeOpacity={0.85}
      onPress={onPress}
      style={[
        styles.button,
        outline && styles.buttonOutline,
        small && styles.buttonSmall,
        style,
      ]}
    >
      <Text
        style={[
          styles.buttonText,
          outline && { color: COLORS.purple },
          small && { fontSize: 12 },
        ]}
      >
        {title}
      </Text>
    </TouchableOpacity>
  );
}

// Search input
export function SearchBox({
  placeholder = 'Search skills, people...',
}) {
  return (
    <View style={styles.search}>
      <Text style={{ fontSize: 17, marginRight: 9 }}>⌕</Text>

      <TextInput
        placeholder={placeholder}
        placeholderTextColor={COLORS.muted}
        style={styles.searchInput}
      />
    </View>
  );
}

// Small category label
export function Pill({
  children,
  label,
  color = COLORS.lavender,
  active = false,
  onPress,
}) {
  const content = label ?? children;
  const pillStyle = [
    styles.pill,
    { backgroundColor: active ? COLORS.purple : color },
  ];
  const textStyle = [
    styles.pillText,
    active && { color: COLORS.white },
  ];

  if (onPress) {
    return (
      <TouchableOpacity onPress={onPress} activeOpacity={0.82} style={pillStyle}>
        <Text style={textStyle}>{content}</Text>
      </TouchableOpacity>
    );
  }

  return (
    <View style={pillStyle}>
      <Text style={textStyle}>{content}</Text>
    </View>
  );
}

// Skill card
export function SkillCard({ item, onPress }) {
  return (
    <TouchableOpacity
      activeOpacity={0.88}
      onPress={onPress}
      style={styles.skillCard}
    >
      {item.image ? (
        <Image
          source={{ uri: item.image }}
          style={styles.skillPhoto}
          resizeMode="cover"
          accessibilityLabel={`${item.title} learning`}
        />
      ) : null}

      <View style={styles.skillTop}>
        <View
          style={[
            styles.skillIcon,
            { backgroundColor: item.color },
          ]}
        >
          <Text style={{ fontSize: 22 }}>✦</Text>
        </View>

        <Pill>{item.tag}</Pill>
      </View>

      <Text style={styles.skillTitle}>
        {item.title}
      </Text>

      <Text style={styles.skillMeta}>
        {item.category} · {item.level}
      </Text>

      <View style={styles.skillBottom}>
        <View
          style={{
            flexDirection: 'row',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <Avatar
            initials={item.initials}
            size={30}
            color={item.color}
          />

          <Text style={styles.owner}>
            {item.owner}
          </Text>
        </View>

        <Text style={styles.rating}>
          ★ {item.rating}
        </Text>
      </View>
    </TouchableOpacity>
  );
}

// View all link
export function SectionLink({ label, onPress }) {
  return (
    <TouchableOpacity onPress={onPress}>
      <Text
        style={{
          color: COLORS.purple,
          fontWeight: '700',
          fontSize: 13,
        }}
      >
        {label} →
      </Text>
    </TouchableOpacity>
  );
}
// Small chip button
export function ChipButton({
  label,
  icon,
  onPress,
}) {
  const content = (
    <View
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: COLORS.cream,
        borderWidth: 1,
        borderColor: COLORS.line,
        paddingHorizontal: 12,
        paddingVertical: 9,
        borderRadius: 12,
        gap: 6,
      }}
    >
      {icon ? (
        <Ionicons
          name={icon}
          size={14}
          color={COLORS.purple}
        />
      ) : null}

      <Text
        style={{
          color: COLORS.purpleDark,
          fontSize: 11,
          fontWeight: '800',
        }}
      >
        {label}
      </Text>
    </View>
  );

  if (onPress) {
    return (
      <TouchableOpacity
        activeOpacity={0.8}
        onPress={onPress}
      >
        {content}
      </TouchableOpacity>
    );
  }

  return content;
}
const styles = StyleSheet.create({
  screen: {
    padding: 20,
    paddingBottom: 34,
    backgroundColor: COLORS.cream,
    flexGrow: 1,
  },

  headingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },

  heading: {
    color: COLORS.dark,
    fontSize: 25,
    fontWeight: '800',
    letterSpacing: -0.6,
  },

  subheading: {
    color: COLORS.muted,
    fontSize: 13,
    marginTop: 5,
    lineHeight: 19,
  },

  button: {
    backgroundColor: COLORS.purple,
    paddingVertical: 15,
    paddingHorizontal: 20,
    borderRadius: 15,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },

  buttonOutline: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.lavender,
    shadowOpacity: 0,
    elevation: 0,
  },

  buttonSmall: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 11,
  },

  buttonText: {
    color: COLORS.white,
    fontWeight: '800',
    fontSize: 14,
  },

  search: {
    height: 52,
    borderRadius: 15,
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginBottom: 20,
  },

  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13,
  },

  pill: {
    borderRadius: 30,
    paddingHorizontal: 10,
    paddingVertical: 6,
  },

  pillText: {
    color: COLORS.purpleDark,
    fontSize: 10,
    fontWeight: '800',
  },

  skillCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    padding: 16,
    marginBottom: 13,
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },

  skillPhoto: {
    width: '100%',
    height: 132,
    borderRadius: 14,
    marginBottom: 15,
    backgroundColor: COLORS.lavender,
  },

  skillTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  skillIcon: {
    width: 44,
    height: 44,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },

  skillTitle: {
    fontSize: 17,
    color: COLORS.dark,
    fontWeight: '800',
  },

  skillMeta: {
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 5,
  },

  skillBottom: {
    borderTopWidth: 1,
    borderTopColor: COLORS.line,
    marginTop: 14,
    paddingTop: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  owner: {
    fontSize: 11,
    color: COLORS.ink,
    fontWeight: '600',
  },

  rating: {
    color: '#B47B27',
    fontWeight: '800',
    fontSize: 12,
  },
});
