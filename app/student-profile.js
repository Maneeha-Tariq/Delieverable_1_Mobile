
import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import {
  Screen,
  FadeIn,
  Avatar,
  Heading,
  PrimaryButton,
} from '../components/UI';
import { COLORS, SHADOW } from '../constants/theme';

const student = {
  name: 'Ayesha Khan',
  initials: 'AK',
  university: 'Software Engineering Student',
  department: 'Computer Science',
  rating: '4.9',
  sessions: '18',
  connections: '12',
  bio: 'Creative learner and passionate designer. I enjoy helping students learn UI/UX design and creating beautiful digital experiences.',
  teaching: ['UI/UX Design', 'Figma', 'Canva', 'Prototyping'],
  learning: ['React Native', 'JavaScript', 'Web Development'],
};

export default function StudentProfile() {
  const router = useRouter();
  const params = useLocalSearchParams();

  const studentName = params.name || student.name;

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.topBar}>
          <TouchableOpacity onPress={() => router.back()}>
            <Text style={styles.back}>‹</Text>
          </TouchableOpacity>

          <Text style={styles.topTitle}>Student Profile</Text>

          <TouchableOpacity>
            <Text style={styles.more}>•••</Text>
          </TouchableOpacity>
        </View>

        <FadeIn>
          <View style={styles.profileCard}>
            <View style={styles.avatarContainer}>
              <Avatar initials="AK" size={88} backgroundColor={COLORS.lavender} />
              <View style={styles.onlineDot} />
            </View>

            <Text style={styles.name}>{studentName}</Text>

            <Text style={styles.role}>{student.university}</Text>

            <Text style={styles.department}>
              🎓 {student.department}
            </Text>

            <View style={styles.memberBadge}>
              <Text style={styles.badgeText}>✦ SKILLSWAP MEMBER</Text>
            </View>

            <View style={styles.stats}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>⭐ {student.rating}</Text>
                <Text style={styles.statLabel}>Rating</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statValue}>{student.sessions}</Text>
                <Text style={styles.statLabel}>Sessions</Text>
              </View>

              <View style={styles.statDivider} />

              <View style={styles.statItem}>
                <Text style={styles.statValue}>{student.connections}</Text>
                <Text style={styles.statLabel}>Connections</Text>
              </View>
            </View>
          </View>
        </FadeIn>

        <FadeIn delay={100}>
          <Text style={styles.sectionTitle}>About Student</Text>

          <View style={styles.infoCard}>
            <Text style={styles.bio}>{student.bio}</Text>
          </View>
        </FadeIn>

        <FadeIn delay={150}>
          <Text style={styles.sectionTitle}>Skills I Can Teach 🎨</Text>

          <View style={styles.skillCard}>
            <View style={styles.skillWrap}>
              {student.teaching.map((skill) => (
                <View key={skill} style={styles.teachingPill}>
                  <Text style={styles.teachingText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </FadeIn>

        <FadeIn delay={200}>
          <Text style={styles.sectionTitle}>Skills I Want to Learn 📚</Text>

          <View style={styles.skillCard}>
            <View style={styles.skillWrap}>
              {student.learning.map((skill) => (
                <View key={skill} style={styles.learningPill}>
                  <Text style={styles.learningText}>{skill}</Text>
                </View>
              ))}
            </View>
          </View>
        </FadeIn>

       
<FadeIn delay={250}>
  <View style={styles.actionCard}>
    <Text style={styles.actionTitle}>
      Connect with {studentName}
    </Text>

    <Text style={styles.actionSubtitle}>
      Start a conversation or exchange skills and learn together.
    </Text>

    <TouchableOpacity
      style={styles.messageButton}
      onPress={() => router.push('/chat/1')}
    >
      <Text style={styles.messageButtonText}>
        Send Message 💬
      </Text>
    </TouchableOpacity>

    <TouchableOpacity
      style={styles.requestButton}
      onPress={() => router.push('/requests')}
    >
      <Text style={styles.requestText}>
        Request Skill Exchange ↗
      </Text>
    </TouchableOpacity>
    <TouchableOpacity
  style={styles.scheduleButton}
  onPress={() => router.push('/schedule-session')}
>
  <Text style={styles.scheduleText}>
    📅 Schedule a Session
  </Text>
</TouchableOpacity>
  </View>
</FadeIn>


        <View style={{ height: 25 }} />
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
    paddingTop: 5,
  },
  back: {
    color: COLORS.dark,
    fontSize: 34,
    lineHeight: 38,
  },
  scheduleButton: {
  backgroundColor: COLORS.lavender,
  borderRadius: 14,
  padding: 14,
  alignItems: 'center',
  marginTop: 11,
},
scheduleText: {
  color: COLORS.purple,
  fontSize: 12,
  fontWeight: '800',
},
  topTitle: {
    color: COLORS.dark,
    fontSize: 15,
    fontWeight: '800',
  },
  more: {
    color: COLORS.purple,
    fontSize: 19,
    fontWeight: '900',
  },
  profileCard: {
    backgroundColor: COLORS.dark,
    borderRadius: 25,
    padding: 22,
    alignItems: 'center',
    marginBottom: 25,
  },
  avatarContainer: {
    position: 'relative',
  },
  onlineDot: {
    position: 'absolute',
    right: 2,
    bottom: 5,
    width: 15,
    height: 15,
    borderRadius: 8,
    backgroundColor: '#39C982',
    borderWidth: 2,
    borderColor: COLORS.dark,
  },
  name: {
    color: COLORS.white,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 13,
  },
  role: {
    color: '#E9DED5',
    fontSize: 12,
    marginTop: 6,
  },
  department: {
    color: '#E9DED5',
    fontSize: 11,
    marginTop: 7,
  },
  memberBadge: {
    backgroundColor: '#65483D',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 14,
  },
  badgeText: {
    color: '#F4E6DC',
    fontSize: 9,
    fontWeight: '800',
  },
  messageButton: {
  backgroundColor: COLORS.purple,
  borderRadius: 14,
  padding: 15,
  alignItems: 'center',
  marginTop: 18,
},

messageButtonText: {
  color: COLORS.white,
  fontSize: 13,
  fontWeight: '800',
},
  stats: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '100%',
    marginTop: 23,
    paddingTop: 18,
    borderTopWidth: 1,
    borderTopColor: '#80665A',
  },
  statItem: {
    alignItems: 'center',
    flex: 1,
  },
  statValue: {
    color: COLORS.white,
    fontSize: 16,
    fontWeight: '900',
  },
  statLabel: {
    color: '#E3D2C5',
    fontSize: 10,
    marginTop: 6,
  },
  statDivider: {
    height: 30,
    width: 1,
    backgroundColor: '#80665A',
  },
  sectionTitle: {
    color: COLORS.dark,
    fontSize: 16,
    fontWeight: '900',
    marginBottom: 11,
    marginTop: 5,
  },
  infoCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 17,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginBottom: 22,
  },
  bio: {
    color: COLORS.muted,
    fontSize: 12,
    lineHeight: 21,
  },
  skillCard: {
    backgroundColor: COLORS.white,
    padding: 16,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: COLORS.line,
    marginBottom: 22,
  },
  skillWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  teachingPill: {
    backgroundColor: COLORS.lavender,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
  teachingText: {
    color: COLORS.purple,
    fontSize: 11,
    fontWeight: '800',
  },
  learningPill: {
    backgroundColor: COLORS.mint,
    paddingHorizontal: 13,
    paddingVertical: 9,
    borderRadius: 20,
  },
  learningText: {
    color: '#27845D',
    fontSize: 11,
    fontWeight: '800',
  },
  actionCard: {
    backgroundColor: COLORS.white,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: COLORS.line,
    padding: 18,
    ...SHADOW,
  },
  actionTitle: {
    color: COLORS.dark,
    fontSize: 16,
    fontWeight: '900',
  },
  actionSubtitle: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 18,
    marginTop: 7,
  },
  requestButton: {
    borderWidth: 1.5,
    borderColor: COLORS.purple,
    borderRadius: 14,
    padding: 14,
    alignItems: 'center',
    marginTop: 11,
  },
  requestText: {
    color: COLORS.purple,
    fontSize: 12,
    fontWeight: '800',
  },
});
