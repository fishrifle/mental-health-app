import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  useTheme,
  IconButton,
  ActivityIndicator,
} from 'react-native-paper';
import { useLocalSearchParams, useRouter, Stack } from 'expo-router';
import { useJournalStore } from '@/stores/journalStore';
import { JournalEntry } from '@/types';

export default function EntryDetailScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { getEntry, updateEntry, deleteEntry } = useJournalStore();

  const [entry, setEntry] = useState<JournalEntry | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    loadEntry();
  }, [id]);

  const loadEntry = async () => {
    if (!id) return;
    setIsLoading(true);
    const loaded = await getEntry(id);
    setEntry(loaded);
    if (loaded) {
      setTitle(loaded.title || '');
      setBody(loaded.body);
    }
    setIsLoading(false);
  };

  const handleSave = async () => {
    if (!entry || !body.trim()) return;

    setIsSaving(true);
    try {
      await updateEntry(entry.id, {
        title: title.trim() || undefined,
        body: body.trim(),
      });
      setEntry({
        ...entry,
        title: title.trim() || undefined,
        body: body.trim(),
        updatedAt: Date.now(),
      });
      setIsEditing(false);
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Entry',
      'Are you sure you want to delete this entry? This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            if (!entry) return;
            await deleteEntry(entry.id);
            router.back();
          },
        },
      ]
    );
  };

  if (isLoading) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  if (!entry) {
    return (
      <View style={[styles.centered, { backgroundColor: theme.colors.background }]}>
        <Text>Entry not found</Text>
      </View>
    );
  }

  const date = new Date(entry.createdAt);
  const updatedDate = new Date(entry.updatedAt);

  return (
    <>
      <Stack.Screen
        options={{
          title: entry.title || 'Journal Entry',
          headerRight: () => (
            <View style={styles.headerButtons}>
              {isEditing ? (
                <>
                  <IconButton
                    icon="close"
                    onPress={() => {
                      setTitle(entry.title || '');
                      setBody(entry.body);
                      setIsEditing(false);
                    }}
                  />
                  <IconButton
                    icon="check"
                    onPress={handleSave}
                    disabled={isSaving || !body.trim()}
                  />
                </>
              ) : (
                <>
                  <IconButton icon="pencil" onPress={() => setIsEditing(true)} />
                  <IconButton icon="delete" onPress={handleDelete} />
                </>
              )}
            </View>
          ),
        }}
      />

      <ScrollView
        style={[styles.container, { backgroundColor: theme.colors.background }]}
        contentContainerStyle={styles.content}
      >
        {isEditing ? (
          <>
            <TextInput
              mode="outlined"
              label="Title (optional)"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />
            <TextInput
              mode="outlined"
              label="Entry"
              value={body}
              onChangeText={setBody}
              multiline
              style={[styles.input, styles.bodyInput]}
            />
            <Button
              mode="contained"
              onPress={handleSave}
              loading={isSaving}
              disabled={isSaving || !body.trim()}
              style={styles.saveButton}
            >
              Save Changes
            </Button>
          </>
        ) : (
          <>
            <Text
              variant="bodySmall"
              style={[styles.date, { color: theme.colors.onSurfaceVariant }]}
            >
              Created: {date.toLocaleDateString()} at{' '}
              {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              {entry.updatedAt !== entry.createdAt && (
                <>
                  {'\n'}Updated: {updatedDate.toLocaleDateString()} at{' '}
                  {updatedDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </>
              )}
            </Text>
            <Text variant="bodyLarge" style={styles.body}>
              {entry.body}
            </Text>
          </>
        )}
      </ScrollView>
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  headerButtons: {
    flexDirection: 'row',
  },
  date: {
    marginBottom: 16,
  },
  body: {
    lineHeight: 24,
  },
  input: {
    marginBottom: 12,
  },
  bodyInput: {
    minHeight: 200,
  },
  saveButton: {
    marginTop: 16,
  },
});
