import React, { useState } from 'react';
import { View, StyleSheet, FlatList, KeyboardAvoidingView, Platform } from 'react-native';
import {
  Text,
  TextInput,
  Button,
  useTheme,
  FAB,
  Portal,
  Modal,
  IconButton,
  Searchbar,
} from 'react-native-paper';
import { useRouter } from 'expo-router';
import { useJournalStore } from '@/stores/journalStore';
import { JournalCard } from '@/components/JournalCard';
import { JournalEntry } from '@/types';

export default function JournalScreen() {
  const theme = useTheme();
  const router = useRouter();
  const { entries, addEntry, searchEntries, isLoading } = useJournalStore();

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState<JournalEntry[] | null>(null);

  const displayedEntries = searchResults ?? entries;

  const handleSearch = async (query: string) => {
    setSearchQuery(query);
    if (query.trim()) {
      const results = await searchEntries(query);
      setSearchResults(results);
    } else {
      setSearchResults(null);
    }
  };

  const handleSubmit = async () => {
    if (!body.trim()) return;

    setIsSubmitting(true);
    try {
      await addEntry(body.trim(), title.trim() || undefined);
      setTitle('');
      setBody('');
      setShowModal(false);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleOpenEntry = (entry: JournalEntry) => {
    router.push(`/entry/${entry.id}`);
  };

  const renderItem = ({ item }: { item: JournalEntry }) => (
    <JournalCard entry={item} onPress={() => handleOpenEntry(item)} />
  );

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Searchbar
          placeholder="Search entries..."
          onChangeText={handleSearch}
          value={searchQuery}
          style={styles.searchBar}
        />
      </View>

      {/* Entries List */}
      <FlatList
        data={displayedEntries}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text
              variant="bodyLarge"
              style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}
            >
              {searchQuery
                ? 'No entries found'
                : "No journal entries yet.\nTap + to write your first entry."}
            </Text>
          </View>
        }
      />

      {/* FAB */}
      <FAB
        icon="plus"
        style={[styles.fab, { backgroundColor: theme.colors.primary }]}
        color={theme.colors.onPrimary}
        onPress={() => setShowModal(true)}
      />

      {/* New Entry Modal */}
      <Portal>
        <Modal
          visible={showModal}
          onDismiss={() => setShowModal(false)}
          contentContainerStyle={[
            styles.modalContent,
            { backgroundColor: theme.colors.surface },
          ]}
        >
          <KeyboardAvoidingView
            behavior={Platform.OS === 'ios' ? 'padding' : undefined}
          >
            <View style={styles.modalHeader}>
              <Text variant="titleLarge">New Entry</Text>
              <IconButton
                icon="close"
                onPress={() => setShowModal(false)}
              />
            </View>

            <TextInput
              mode="outlined"
              label="Title (optional)"
              value={title}
              onChangeText={setTitle}
              style={styles.input}
            />

            <TextInput
              mode="outlined"
              label="What's on your mind?"
              value={body}
              onChangeText={setBody}
              multiline
              numberOfLines={8}
              style={[styles.input, styles.bodyInput]}
            />

            <Text
              variant="bodySmall"
              style={[styles.charCount, { color: theme.colors.onSurfaceVariant }]}
            >
              {body.length} characters
            </Text>

            <Button
              mode="contained"
              onPress={handleSubmit}
              loading={isSubmitting}
              disabled={isSubmitting || !body.trim()}
              style={styles.submitButton}
            >
              Save Entry
            </Button>
          </KeyboardAvoidingView>
        </Modal>
      </Portal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  searchContainer: {
    padding: 16,
    paddingBottom: 8,
  },
  searchBar: {
    elevation: 0,
  },
  listContent: {
    padding: 16,
    paddingTop: 8,
    flexGrow: 1,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingTop: 64,
  },
  emptyText: {
    textAlign: 'center',
  },
  fab: {
    position: 'absolute',
    right: 16,
    bottom: 16,
  },
  modalContent: {
    margin: 20,
    padding: 20,
    borderRadius: 12,
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  input: {
    marginBottom: 12,
  },
  bodyInput: {
    minHeight: 150,
  },
  charCount: {
    textAlign: 'right',
    marginBottom: 16,
  },
  submitButton: {
    marginTop: 8,
  },
});
