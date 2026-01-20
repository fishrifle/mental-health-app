import React from 'react';
import { View, StyleSheet, Linking } from 'react-native';
import {
  Portal,
  Modal,
  Text,
  Button,
  useTheme,
  Divider,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface CrisisAlertProps {
  visible: boolean;
  onDismiss: () => void;
}

export function CrisisAlert({ visible, onDismiss }: CrisisAlertProps) {
  const theme = useTheme();

  const handleCall988 = () => {
    Linking.openURL('tel:988');
  };

  const handleTextCrisisLine = () => {
    Linking.openURL('sms:741741?body=HOME');
  };

  return (
    <Portal>
      <Modal
        visible={visible}
        onDismiss={onDismiss}
        contentContainerStyle={[
          styles.container,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="heart"
            size={48}
            color={theme.colors.error}
          />
          <Text variant="headlineSmall" style={styles.title}>
            We're Here For You
          </Text>
        </View>

        <Text
          variant="bodyLarge"
          style={[styles.message, { color: theme.colors.onSurfaceVariant }]}
        >
          It sounds like you might be going through a really difficult time. Your
          feelings are valid, and you don't have to face this alone.
        </Text>

        <Divider style={styles.divider} />

        <Text variant="titleMedium" style={styles.resourcesTitle}>
          Talk to Someone Now
        </Text>

        <View style={styles.resourceList}>
          <View style={styles.resourceItem}>
            <MaterialCommunityIcons
              name="phone"
              size={24}
              color={theme.colors.primary}
            />
            <View style={styles.resourceText}>
              <Text variant="titleSmall">988 Suicide & Crisis Lifeline</Text>
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Free, confidential support 24/7
              </Text>
            </View>
            <Button mode="contained-tonal" onPress={handleCall988}>
              Call
            </Button>
          </View>

          <View style={styles.resourceItem}>
            <MaterialCommunityIcons
              name="message-text"
              size={24}
              color={theme.colors.primary}
            />
            <View style={styles.resourceText}>
              <Text variant="titleSmall">Crisis Text Line</Text>
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.onSurfaceVariant }}
              >
                Text HOME to 741741
              </Text>
            </View>
            <Button mode="contained-tonal" onPress={handleTextCrisisLine}>
              Text
            </Button>
          </View>
        </View>

        <Text
          variant="bodySmall"
          style={[styles.note, { color: theme.colors.onSurfaceVariant }]}
        >
          Remember: Reaching out is a sign of strength. These services are
          completely free and confidential.
        </Text>

        <Button
          mode="text"
          onPress={onDismiss}
          style={styles.dismissButton}
        >
          Continue Chatting
        </Button>
      </Modal>
    </Portal>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 24,
    borderRadius: 16,
  },
  header: {
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    marginTop: 12,
    textAlign: 'center',
  },
  message: {
    textAlign: 'center',
    lineHeight: 24,
  },
  divider: {
    marginVertical: 20,
  },
  resourcesTitle: {
    marginBottom: 16,
  },
  resourceList: {
    gap: 16,
  },
  resourceItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  resourceText: {
    flex: 1,
  },
  note: {
    marginTop: 20,
    textAlign: 'center',
    fontStyle: 'italic',
  },
  dismissButton: {
    marginTop: 16,
  },
});
