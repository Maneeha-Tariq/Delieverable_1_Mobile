
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  Animated
} from 'react-native';

import { useRouter } from 'expo-router';

import {
  Screen,
  PrimaryButton
} from '../components/UI';

import { COLORS } from '../constants/theme';

export default function Welcome() {
  const router = useRouter();

  const float1 = useRef(new Animated.Value(0)).current;
  const float2 = useRef(new Animated.Value(0)).current;
  const logoScale = useRef(new Animated.Value(0.5)).current;
  const fade = useRef(new Animated.Value(0)).current;
  const sparkle = useRef(new Animated.Value(0)).current;

  useEffect(() => {

    const floatingAnimation = (value, duration) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(value, {
            toValue: 1,
            duration,
            useNativeDriver: true,
          }),
          Animated.timing(value, {
            toValue: 0,
            duration,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const animation1 = floatingAnimation(float1, 2200);
    const animation2 = floatingAnimation(float2, 2800);
    const animation3 = floatingAnimation(sparkle, 1500);

    Animated.parallel([
      Animated.spring(logoScale, {
        toValue: 1,
        friction: 5,
        tension: 50,
        useNativeDriver: true,
      }),
      Animated.timing(fade, {
        toValue: 1,
        duration: 1200,
        useNativeDriver: true,
      }),
    ]).start();

    animation1.start();
    animation2.start();
    animation3.start();

    return () => {
      animation1.stop();
      animation2.stop();
      animation3.stop();
    };

  }, []);

  const floatingStyle = (animation, distance) => ({
    transform: [{
      translateY: animation.interpolate({
        inputRange: [0, 1],
        outputRange: [0, -distance],
      })
    }]
  });

  return (
    <Screen>

      <View style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: 30,
        overflow: 'hidden'
      }}>

        {/* Background Floating Circles */}

        <Animated.View style={[
          floatingStyle(float1, 25),
          {
            position: 'absolute',
            top: 35,
            right: -30,
            width: 150,
            height: 150,
            borderRadius: 75,
            backgroundColor: COLORS.lavender,
            opacity: 0.65
          }
        ]} />

        <Animated.View style={[
          floatingStyle(float2, 20),
          {
            position: 'absolute',
            bottom: 100,
            left: -45,
            width: 140,
            height: 140,
            borderRadius: 70,
            backgroundColor: COLORS.mint,
            opacity: 0.8
          }
        ]} />

        <Animated.View style={{
          position: 'absolute',
          top: 125,
          left: 35,
          opacity: sparkle.interpolate({
            inputRange: [0, 1],
            outputRange: [0.3, 1]
          }),
          transform: [{
            rotate: sparkle.interpolate({
              inputRange: [0, 1],
              outputRange: ['0deg', '35deg']
            })
          }]
        }}>
          <Text style={{ fontSize: 35, color: COLORS.purple }}>
            ✦
          </Text>
        </Animated.View>

        <Animated.View style={{
          position: 'absolute',
          right: 35,
          bottom: 220,
          opacity: sparkle
        }}>
          <Text style={{ fontSize: 27, color: COLORS.purple }}>
            ✧
          </Text>
        </Animated.View>

        {/* Animated Logo */}

        <Animated.View style={{
          transform: [{ scale: logoScale }],
          alignItems: 'center'
        }}>
          <View style={{
            width: 100,
            height: 100,
            borderRadius: 32,
            backgroundColor: COLORS.lavender,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 2,
            borderColor: '#EAD3C5'
          }}>
            <Text style={{
              color: COLORS.purple,
              fontSize: 55,
              fontWeight: '900'
            }}>
              S
            </Text>
          </View>
        </Animated.View>

        {/* App Name */}

        <Animated.View style={{
          opacity: fade,
          alignItems: 'center'
        }}>
          <Text style={{
            fontSize: 34,
            fontWeight: '900',
            color: COLORS.dark,
            marginTop: 20
          }}>
            SkillSwap
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 13,
            marginTop: 7
          }}>
            Share Skills. Build Connections.
          </Text>
        </Animated.View>

        {/* Floating Learning Card */}

        <Animated.View style={[
          floatingStyle(float1, 12),
          {
            marginTop: 40,
            width: 235,
            height: 180,
            borderRadius: 30,
            backgroundColor: COLORS.dark,
            alignItems: 'center',
            justifyContent: 'center',
            shadowColor: COLORS.dark,
            shadowOpacity: 0.2,
            shadowRadius: 20,
            elevation: 7
          }
        ]}>
          <Text style={{ fontSize: 62 }}>
            🎓
          </Text>

          <Text style={{
            color: 'white',
            fontSize: 19,
            fontWeight: '900',
            marginTop: 10
          }}>
            Learn Together
          </Text>

          <Text style={{
            color: '#EAD3C5',
            fontSize: 11,
            marginTop: 7
          }}>
            Your skills have value!
          </Text>
        </Animated.View>

        {/* Welcome Text */}

        <Animated.View style={{
          opacity: fade,
          alignItems: 'center'
        }}>
          <Text style={{
            color: COLORS.dark,
            fontSize: 23,
            fontWeight: '900',
            textAlign: 'center',
            marginTop: 35,
            lineHeight: 31
          }}>
            Discover. Share.{'\n'}Grow Together.
          </Text>

          <Text style={{
            color: COLORS.muted,
            fontSize: 12,
            textAlign: 'center',
            lineHeight: 20,
            marginTop: 10,
            paddingHorizontal: 15
          }}>
            Connect with students, exchange knowledge
            and learn something new every day.
          </Text>
        </Animated.View>

        {/* Buttons */}

        <Animated.View style={{
          width: '100%',
          marginTop: 28,
          opacity: fade
        }}>
          <PrimaryButton
            title="Get Started  →"
            onPress={() => router.push('/login')}
          />

          <Text
            onPress={() => router.push('/signup')}
            style={{
              textAlign: 'center',
              color: COLORS.purple,
              fontWeight: '800',
              marginTop: 20,
              fontSize: 13
            }}
          >
            New to SkillSwap? Create Account
          </Text>
        </Animated.View>

      </View>
    </Screen>
  );
}
