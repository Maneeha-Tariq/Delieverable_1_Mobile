
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import { useRouter } from 'expo-router';
import { COLORS, SHADOW } from '../../constants/theme';
import { Screen, Avatar, Heading } from '../../components/UI';

const chatList = [
  {
    id: '1',
    name: 'Ayesha Khan',
    message: 'Thank you! See you tomorrow 😊',
    time: '10:42 AM',
    unread: 2,
    color: COLORS.pink,
    online: true,
  },
  {
    id: '2',
    name: 'Hassan Ali',
    message: 'Can you share the design notes?',
    time: '9:15 AM',
    unread: 0,
    color: COLORS.mint,
    online: true,
  },
  {
    id: '3',
    name: 'Sara Ahmed',
    message: 'That was a great learning session!',
    time: 'Yesterday',
    unread: 0,
    color: COLORS.lavender,
    online: false,
  },
  {
    id: '4',
    name: 'Usman Malik',
    message: 'I will send you the project files.',
    time: 'Yesterday',
    unread: 1,
    color: COLORS.blue,
    online: false,
  },
];

export default function Chats() {
  const router = useRouter();

  return (
    <Screen>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.smallTitle}>YOUR CONNECTIONS</Text>
            <Heading title="Messages 💬" subtitle="Stay connected and keep learning." />
          </View>
          <TouchableOpacity style={styles.newChat}>
            <Text style={styles.newChatText}>+</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.search}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            placeholder="Search conversations..."
            placeholderTextColor={COLORS.muted}
            style={styles.searchInput}
          />
        </View>

        <Text style={styles.sectionTitle}>Recent Conversations</Text>

        {chatList.map((chat) => (
          <TouchableOpacity
            key={chat.id}
            style={styles.chatCard}
            activeOpacity={0.8}
            onPress={() => router.push(`/chat/${chat.id}`)}
          >
            <View style={styles.avatarWrap}>
              <Avatar name={chat.name} size={52} />
              {chat.online && <View style={styles.onlineDot} />}
            </View>

            <View style={styles.chatInfo}>
              <View style={styles.nameRow}>
                <Text style={styles.name}>{chat.name}</Text>
                <Text style={styles.time}>{chat.time}</Text>
              </View>
              <View style={styles.messageRow}>
                <Text numberOfLines={1} style={styles.message}>
                  {chat.message}
                </Text>
                {chat.unread > 0 && (
                  <View style={styles.unreadBadge}>
                    <Text style={styles.unreadText}>{chat.unread}</Text>
                  </View>
                )}
              </View>
            </View>
          </TouchableOpacity>
        ))}

        <View style={styles.tip}>
          <Text style={styles.tipIcon}>✨</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.tipTitle}>Learn together</Text>
            <Text style={styles.tipText}>
              Connect with your skill partners and make every conversation count.
            </Text>
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  smallTitle: {
    color: COLORS.purple,
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 1.5,
    marginBottom: 7,
  },
  newChat: {
    width: 44,
    height: 44,
    borderRadius: 15,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
    ...SHADOW,
  },
  newChatText: {
    color: COLORS.white,
    fontSize: 28,
    lineHeight: 31,
  },
  search: {
    height: 52,
    backgroundColor: COLORS.white,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: COLORS.line,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 15,
    marginTop: 22,
  },
  searchIcon: {
    fontSize: 25,
    color: COLORS.muted,
    marginRight: 10,
  },
  searchInput: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13,
  },
  sectionTitle: {
    color: COLORS.ink,
    fontSize: 15,
    fontWeight: '800',
    marginTop: 27,
    marginBottom: 12,
  },
  chatCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderRadius: 18,
    padding: 14,
    marginBottom: 11,
    borderWidth: 1,
    borderColor: COLORS.line,
    ...SHADOW,
  },
  avatarWrap: {
    position: 'relative',
    marginRight: 13,
  },
  onlineDot: {
    position: 'absolute',
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#38B878',
    borderWidth: 2,
    borderColor: COLORS.white,
    right: 0,
    bottom: 1,
  },
  chatInfo: {
    flex: 1,
  },
  nameRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  name: {
    color: COLORS.ink,
    fontSize: 13,
    fontWeight: '800',
  },
  time: {
    color: COLORS.muted,
    fontSize: 10,
  },
  messageRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  message: {
    color: COLORS.muted,
    fontSize: 11,
    flex: 1,
    marginRight: 8,
  },
  unreadBadge: {
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadText: {
    color: COLORS.white,
    fontSize: 10,
    fontWeight: '800',
  },
  tip: {
    backgroundColor: COLORS.lavender,
    borderRadius: 18,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginTop: 13,
    marginBottom: 25,
  },
  tipIcon: {
    fontSize: 25,
  },
  tipTitle: {
    color: COLORS.dark,
    fontWeight: '800',
    fontSize: 13,
    marginBottom: 4,
  },
  tipText: {
    color: COLORS.muted,
    fontSize: 11,
    lineHeight: 17,
  },
});
