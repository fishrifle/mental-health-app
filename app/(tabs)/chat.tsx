import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  StyleSheet,
  FlatList,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import {
  Text,
  TextInput,
  IconButton,
  useTheme,
  ActivityIndicator,
  Snackbar,
  Card,
  Button,
} from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useChatStore } from '@/stores/chatStore';
import { useSettingsStore } from '@/stores/settingsStore';
import { ChatBubble } from '@/components/ChatBubble';
import { CrisisAlert } from '@/components/CrisisAlert';
import { DisclaimerModal } from '@/components/DisclaimerModal';
import { ChatMessage } from '@/types';
import { claudeService } from '@/services/claude';

export default function ChatScreen() {
  const theme = useTheme();
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const {
    messages,
    currentConversationId,
    isSending,
    error,
    showCrisisAlert,
    sendMessage,
    createConversation,
    dismissCrisisAlert,
    clearError,
  } = useChatStore();

  const { settings, markDisclaimerSeen, getApiKey } = useSettingsStore();

  const [inputText, setInputText] = useState('');
  const [showDisclaimer, setShowDisclaimer] = useState(false);
  const [hasApiKey, setHasApiKey] = useState(false);

  useEffect(() => {
    // Check if disclaimer needs to be shown
    if (!settings.hasSeenDisclaimer) {
      setShowDisclaimer(true);
    }

    // Check for API key
    checkApiKey();
  }, [settings.hasSeenDisclaimer]);

  const checkApiKey = async () => {
    const key = await getApiKey();
    setHasApiKey(!!key && claudeService.isInitialized());
  };

  const handleAcceptDisclaimer = async () => {
    await markDisclaimerSeen();
    setShowDisclaimer(false);
  };

  const handleSend = async () => {
    if (!inputText.trim() || isSending) return;

    const text = inputText.trim();
    setInputText('');

    await sendMessage(text);

    // Scroll to bottom
    setTimeout(() => {
      flatListRef.current?.scrollToEnd({ animated: true });
    }, 100);
  };

  const handleNewConversation = async () => {
    await createConversation();
  };

  const renderMessage = ({ item }: { item: ChatMessage }) => (
    <ChatBubble message={item} />
  );

  // If no API key, show setup prompt
  if (!hasApiKey) {
    return (
      <View style={[styles.container, styles.centered, { backgroundColor: theme.colors.background }]}>
        <Card style={styles.setupCard}>
          <Card.Content style={styles.setupContent}>
            <Text variant="headlineSmall" style={styles.setupTitle}>
              Set Up AI Companion
            </Text>
            <Text
              variant="bodyMedium"
              style={[styles.setupText, { color: theme.colors.onSurfaceVariant }]}
            >
              To chat with the AI therapist, you'll need to add your Claude API key
              in settings.
            </Text>
            <Text
              variant="bodySmall"
              style={[styles.setupNote, { color: theme.colors.onSurfaceVariant }]}
            >
              Get your API key at console.anthropic.com
            </Text>
            <Button
              mode="contained"
              onPress={() => router.push('/settings')}
              style={styles.setupButton}
            >
              Go to Settings
            </Button>
          </Card.Content>
        </Card>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={90}
    >
      {/* Header with new conversation button */}
      <View style={[styles.header, { borderBottomColor: theme.colors.surfaceVariant }]}>
        <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
          {messages.length} messages
        </Text>
        <IconButton
          icon="plus-circle-outline"
          size={24}
          onPress={handleNewConversation}
          disabled={isSending}
        />
      </View>

      {/* Messages */}
      <FlatList
        ref={flatListRef}
        data={messages}
        renderItem={renderMessage}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.messageList}
        onContentSizeChange={() => flatListRef.current?.scrollToEnd()}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text
              variant="headlineSmall"
              style={[styles.welcomeTitle, { color: theme.colors.primary }]}
            >
              Hi there!
            </Text>
            <Text
              variant="bodyMedium"
              style={[styles.welcomeText, { color: theme.colors.onSurfaceVariant }]}
            >
              I'm your AI companion. I'm here to listen and support you. Feel free
              to share what's on your mind.
            </Text>
            <Text
              variant="bodySmall"
              style={[styles.welcomeNote, { color: theme.colors.onSurfaceVariant }]}
            >
              Remember: I'm an AI, not a licensed therapist. For serious concerns,
              please seek professional help.
            </Text>
          </View>
        }
      />

      {/* Typing Indicator */}
      {isSending && (
        <View style={styles.typingIndicator}>
          <ActivityIndicator size="small" />
          <Text
            variant="bodySmall"
            style={[styles.typingText, { color: theme.colors.onSurfaceVariant }]}
          >
            Thinking...
          </Text>
        </View>
      )}

      {/* Input Area */}
      <View style={[styles.inputContainer, { backgroundColor: theme.colors.surface }]}>
        <TextInput
          mode="outlined"
          placeholder="Type your message..."
          value={inputText}
          onChangeText={setInputText}
          style={styles.input}
          multiline
          maxLength={2000}
          disabled={isSending}
          onSubmitEditing={handleSend}
        />
        <IconButton
          icon="send"
          mode="contained"
          size={24}
          onPress={handleSend}
          disabled={!inputText.trim() || isSending}
          style={styles.sendButton}
        />
      </View>

      {/* Crisis Alert Modal */}
      <CrisisAlert visible={showCrisisAlert} onDismiss={dismissCrisisAlert} />

      {/* Disclaimer Modal */}
      <DisclaimerModal
        visible={showDisclaimer}
        onAccept={handleAcceptDisclaimer}
      />

      {/* Error Snackbar */}
      <Snackbar
        visible={!!error}
        onDismiss={clearError}
        duration={5000}
        action={{
          label: 'Dismiss',
          onPress: clearError,
        }}
      >
        {error}
      </Snackbar>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 4,
    borderBottomWidth: 1,
  },
  messageList: {
    paddingVertical: 16,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
    paddingTop: 64,
  },
  welcomeTitle: {
    marginBottom: 12,
  },
  welcomeText: {
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 16,
  },
  welcomeNote: {
    textAlign: 'center',
    fontStyle: 'italic',
  },
  typingIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 8,
    gap: 8,
  },
  typingText: {
    fontStyle: 'italic',
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    padding: 8,
    paddingBottom: 12,
    gap: 8,
  },
  input: {
    flex: 1,
    maxHeight: 100,
  },
  sendButton: {
    marginBottom: 4,
  },
  setupCard: {
    maxWidth: 400,
  },
  setupContent: {
    alignItems: 'center',
    padding: 16,
  },
  setupTitle: {
    marginBottom: 12,
    textAlign: 'center',
  },
  setupText: {
    textAlign: 'center',
    marginBottom: 8,
  },
  setupNote: {
    textAlign: 'center',
    fontStyle: 'italic',
    marginBottom: 20,
  },
  setupButton: {
    marginTop: 8,
  },
});
