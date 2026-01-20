import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import { ChatMessage } from '@/types';
import { Colors } from '@/constants/colors';

interface ChatBubbleProps {
  message: ChatMessage;
}

export function ChatBubble({ message }: ChatBubbleProps) {
  const theme = useTheme();
  const isUser = message.role === 'user';
  const isDark = theme.dark;
  const colors = isDark ? Colors.dark : Colors.light;

  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.aiContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          isUser
            ? [styles.userBubble, { backgroundColor: colors.userBubble }]
            : [styles.aiBubble, { backgroundColor: colors.aiBubble }],
          message.flaggedCrisis && styles.crisisBubble,
        ]}
      >
        <Text
          style={[
            styles.text,
            { color: isUser ? colors.userText : colors.aiText },
          ]}
        >
          {message.content}
        </Text>
        <Text
          style={[
            styles.time,
            { color: isUser ? colors.userText + '99' : colors.aiText + '99' },
          ]}
        >
          {new Date(message.createdAt).toLocaleTimeString([], {
            hour: '2-digit',
            minute: '2-digit',
          })}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginVertical: 4,
    paddingHorizontal: 16,
  },
  userContainer: {
    alignItems: 'flex-end',
  },
  aiContainer: {
    alignItems: 'flex-start',
  },
  bubble: {
    maxWidth: '85%',
    padding: 12,
    borderRadius: 16,
  },
  userBubble: {
    borderBottomRightRadius: 4,
  },
  aiBubble: {
    borderBottomLeftRadius: 4,
  },
  crisisBubble: {
    borderWidth: 2,
    borderColor: '#EF4444',
  },
  text: {
    fontSize: 15,
    lineHeight: 22,
  },
  time: {
    fontSize: 11,
    marginTop: 4,
    alignSelf: 'flex-end',
  },
});
