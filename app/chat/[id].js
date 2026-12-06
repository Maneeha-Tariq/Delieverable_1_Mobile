
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { COLORS } from '../../constants/theme';
import { Screen, Avatar } from '../../components/UI';

const studentNames = {
  '1': 'Ayesha Khan',
  '2': 'Hassan Ali',
  '3': 'Sara Ahmed',
  '4': 'Usman Malik',
};

export default function ChatConversation() {
  const router = useRouter();
  const { id } = useLocalSearchParams();

  const studentName = studentNames[id] || 'Student';

  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    { id: '1', text: 'Hey! How are you?', sent: false, time: '10:30 AM' },
    { id: '2', text: 'I am good! How about you?', sent: true, time: '10:32 AM' },
    { id: '3', text: 'I wanted to discuss our next learning session.', sent: false, time: '10:35 AM' },
    { id: '4', text: 'Sure! We can plan it for tomorrow 😊', sent: true, time: '10:38 AM' },
  ]);

  const sendMessage = () => {
    if (!message.trim()) return;

    setMessages((previous) => [
      ...previous,
      {
        id: String(Date.now()),
        text: message.trim(),
        sent: true,
        time: 'Just now',
      },
    ]);

    setMessage('');
  };

  return (
    <Screen>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Text style={styles.backText}>‹</Text>
          </TouchableOpacity>

          <Avatar name={studentName} size={43} />

          <View style={styles.headerInfo}>
            <Text style={styles.studentName}>{studentName}</Text>
            <Text style={styles.online}>● Online</Text>
          </View>

          <TouchableOpacity style={styles.moreButton}>
            <Text style={styles.moreText}>•••</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.chatLabel}>
          <Text style={styles.chatLabelText}>YOUR SKILL PARTNER</Text>
        </View>

        <ScrollView
          style={styles.messagesArea}
          contentContainerStyle={styles.messagesContent}
          showsVerticalScrollIndicator={false}
        >
          <Text style={styles.dateLabel}>TODAY</Text>

          {messages.map((item) => (
            <View
              key={item.id}
              style={[
                styles.messageRow,
                item.sent ? styles.sentRow : styles.receivedRow,
              ]}
            >
              <View
                style={[
                  styles.bubble,
                  item.sent ? styles.sentBubble : styles.receivedBubble,
                ]}
              >
                <Text
                  style={[
                    styles.messageText,
                    item.sent && styles.sentMessageText,
                  ]}
                >
                  {item.text}
                </Text>

                <Text
                  style={[
                    styles.messageTime,
                    item.sent && styles.sentMessageTime,
                  ]}
                >
                  {item.time}
                </Text>
              </View>
            </View>
          ))}
        </ScrollView>

        <View style={styles.inputArea}>
          <TextInput
            style={styles.input}
            placeholder="Write a message..."
            placeholderTextColor={COLORS.muted}
            value={message}
            onChangeText={setMessage}
            multiline
          />

          <TouchableOpacity
            style={styles.sendButton}
            onPress={sendMessage}
            activeOpacity={0.8}
          >
            <Text style={styles.sendText}>➤</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.line,
    gap: 11,
  },
  backButton: {
    width: 30,
    alignItems: 'center',
  },
  backText: {
    fontSize: 34,
    color: COLORS.dark,
    lineHeight: 38,
  },
  headerInfo: {
    flex: 1,
  },
  studentName: {
    color: COLORS.ink,
    fontSize: 14,
    fontWeight: '800',
  },
  online: {
    color: '#38A875',
    fontSize: 10,
    marginTop: 4,
  },
  moreButton: {
    padding: 8,
  },
  moreText: {
    color: COLORS.muted,
    fontSize: 18,
    fontWeight: '800',
  },
  chatLabel: {
    alignSelf: 'center',
    backgroundColor: COLORS.lavender,
    paddingHorizontal: 13,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 17,
  },
  chatLabelText: {
    color: COLORS.purple,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },
  messagesArea: {
    flex: 1,
    marginTop: 18,
  },
  messagesContent: {
    paddingBottom: 18,
  },
  dateLabel: {
    textAlign: 'center',
    color: COLORS.muted,
    fontSize: 10,
    fontWeight: '700',
    marginBottom: 20,
  },
  messageRow: {
    flexDirection: 'row',
    marginBottom: 15,
  },
  sentRow: {
    justifyContent: 'flex-end',
  },
  receivedRow: {
    justifyContent: 'flex-start',
  },
  bubble: {
    maxWidth: '82%',
    paddingHorizontal: 15,
    paddingVertical: 11,
    borderRadius: 17,
  },
  sentBubble: {
    backgroundColor: COLORS.purple,
    borderBottomRightRadius: 4,
  },
  receivedBubble: {
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderBottomLeftRadius: 4,
  },
  messageText: {
    color: COLORS.ink,
    fontSize: 13,
    lineHeight: 20,
  },
  sentMessageText: {
    color: COLORS.white,
  },
  messageTime: {
    color: COLORS.muted,
    fontSize: 9,
    textAlign: 'right',
    marginTop: 6,
  },
  sentMessageTime: {
    color: '#F3E4D9',
  },
  inputArea: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: COLORS.white,
    borderWidth: 1,
    borderColor: COLORS.line,
    borderRadius: 18,
    padding: 7,
    marginTop: 10,
    marginBottom: 8,
  },
  input: {
    flex: 1,
    color: COLORS.ink,
    fontSize: 13,
    maxHeight: 90,
    paddingHorizontal: 10,
    paddingVertical: 9,
  },
  sendButton: {
    width: 43,
    height: 43,
    borderRadius: 14,
    backgroundColor: COLORS.purple,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendText: {
    color: COLORS.white,
    fontSize: 20,
  },
});
