import React from 'react';
import { View, StyleSheet } from 'react-native';
import {
  Portal,
  Modal,
  Text,
  Button,
  useTheme,
  Checkbox,
} from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';

interface DisclaimerModalProps {
  visible: boolean;
  onAccept: () => void;
}

export function DisclaimerModal({ visible, onAccept }: DisclaimerModalProps) {
  const theme = useTheme();
  const [understood, setUnderstood] = React.useState(false);

  return (
    <Portal>
      <Modal
        visible={visible}
        dismissable={false}
        contentContainerStyle={[
          styles.container,
          { backgroundColor: theme.colors.surface },
        ]}
      >
        <View style={styles.header}>
          <MaterialCommunityIcons
            name="robot-outline"
            size={48}
            color={theme.colors.primary}
          />
          <Text variant="headlineSmall" style={styles.title}>
            AI Companion Disclaimer
          </Text>
        </View>

        <View style={styles.content}>
          <Text
            variant="bodyMedium"
            style={[styles.text, { color: theme.colors.onSurfaceVariant }]}
          >
            Welcome to MindfulMe's AI companion. Before you begin, please understand:
          </Text>

          <View style={styles.bulletList}>
            <BulletPoint
              text="I am an AI, not a licensed therapist or medical professional"
              theme={theme}
            />
            <BulletPoint
              text="I cannot provide diagnoses, medical advice, or prescriptions"
              theme={theme}
            />
            <BulletPoint
              text="Our conversations are not a substitute for professional mental health care"
              theme={theme}
            />
            <BulletPoint
              text="If you're in crisis, please contact 988 (Suicide & Crisis Lifeline) immediately"
              theme={theme}
            />
            <BulletPoint
              text="Your conversations are stored locally on your device"
              theme={theme}
            />
          </View>

          <Text
            variant="bodyMedium"
            style={[styles.text, { color: theme.colors.onSurfaceVariant }]}
          >
            I'm here to listen, offer supportive responses, and suggest healthy coping
            strategies. For serious mental health concerns, please seek professional help.
          </Text>
        </View>

        <View style={styles.checkboxRow}>
          <Checkbox
            status={understood ? 'checked' : 'unchecked'}
            onPress={() => setUnderstood(!understood)}
          />
          <Text
            variant="bodyMedium"
            onPress={() => setUnderstood(!understood)}
            style={styles.checkboxLabel}
          >
            I understand and agree
          </Text>
        </View>

        <Button
          mode="contained"
          onPress={onAccept}
          disabled={!understood}
          style={styles.button}
        >
          Get Started
        </Button>
      </Modal>
    </Portal>
  );
}

function BulletPoint({
  text,
  theme,
}: {
  text: string;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <View style={styles.bulletItem}>
      <MaterialCommunityIcons
        name="circle-small"
        size={24}
        color={theme.colors.primary}
      />
      <Text
        variant="bodyMedium"
        style={[styles.bulletText, { color: theme.colors.onSurfaceVariant }]}
      >
        {text}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    margin: 20,
    padding: 24,
    borderRadius: 16,
    maxHeight: '90%',
  },
  header: {
    alignItems: 'center',
    marginBottom: 20,
  },
  title: {
    marginTop: 12,
    textAlign: 'center',
  },
  content: {
    marginBottom: 20,
  },
  text: {
    lineHeight: 22,
    marginBottom: 12,
  },
  bulletList: {
    marginVertical: 12,
  },
  bulletItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  bulletText: {
    flex: 1,
    lineHeight: 22,
  },
  checkboxRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  checkboxLabel: {
    flex: 1,
  },
  button: {
    marginTop: 8,
  },
});
