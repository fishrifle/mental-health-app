import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, FlatList } from 'react-native';
import {
  Text,
  Card,
  TextInput,
  Button,
  useTheme,
  Divider,
  IconButton,
  Chip,
} from 'react-native-paper';
import { useMoodStore } from '@/stores/moodStore';
import { MoodPicker } from '@/components/MoodPicker';
import { MoodLevel, MoodEntry } from '@/types';
import { MOODS } from '@/constants/moods';

export default function MoodScreen() {
  const theme = useTheme();
  const { moods, addMood, deleteMood, isLoading, getTodaysMood, getAverageMood, getMoodStreak } =
    useMoodStore();

  const [selectedMood, setSelectedMood] = useState<MoodLevel | null>(null);
  const [note, setNote] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const todaysMood = getTodaysMood();
  const averageMood = getAverageMood(7);
  const streak = getMoodStreak();

  const handleSubmit = async () => {
    if (!selectedMood) return;

    setIsSubmitting(true);
    try {
      await addMood(selectedMood, note.trim() || undefined);
      setSelectedMood(null);
      setNote('');
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderMoodItem = ({ item }: { item: MoodEntry }) => {
    const mood = MOODS[item.level];
    const date = new Date(item.createdAt);

    return (
      <Card style={styles.moodCard} mode="outlined">
        <Card.Content style={styles.moodCardContent}>
          <View style={styles.moodCardLeft}>
            <Text style={styles.moodEmoji}>{mood.emoji}</Text>
            <View>
              <Text variant="bodyMedium" style={{ color: mood.color }}>
                {mood.label}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                {date.toLocaleDateString()} {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </Text>
            </View>
          </View>
          <IconButton
            icon="delete-outline"
            size={20}
            onPress={() => deleteMood(item.id)}
          />
        </Card.Content>
        {item.note && (
          <Card.Content>
            <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
              {item.note}
            </Text>
          </Card.Content>
        )}
      </Card>
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.colors.background }]}>
      <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
        {/* Stats Row */}
        <View style={styles.statsRow}>
          <Card style={styles.statCard} mode="outlined">
            <Card.Content style={styles.statContent}>
              <Text variant="headlineMedium">
                {streak}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Day Streak
              </Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard} mode="outlined">
            <Card.Content style={styles.statContent}>
              <Text variant="headlineMedium">
                {averageMood ? averageMood.toFixed(1) : '-'}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                7-Day Avg
              </Text>
            </Card.Content>
          </Card>
          <Card style={styles.statCard} mode="outlined">
            <Card.Content style={styles.statContent}>
              <Text style={styles.statEmoji}>
                {todaysMood ? MOODS[todaysMood.level].emoji : '➖'}
              </Text>
              <Text variant="bodySmall" style={{ color: theme.colors.onSurfaceVariant }}>
                Today
              </Text>
            </Card.Content>
          </Card>
        </View>

        {/* Mood Input Card */}
        <Card style={styles.inputCard} mode="elevated">
          <Card.Content>
            <MoodPicker selectedMood={selectedMood} onSelect={setSelectedMood} />

            {selectedMood && (
              <>
                <TextInput
                  mode="outlined"
                  label="Add a note (optional)"
                  value={note}
                  onChangeText={setNote}
                  multiline
                  numberOfLines={3}
                  style={styles.noteInput}
                />

                <Button
                  mode="contained"
                  onPress={handleSubmit}
                  loading={isSubmitting}
                  disabled={isSubmitting}
                  style={styles.submitButton}
                >
                  Log Mood
                </Button>
              </>
            )}
          </Card.Content>
        </Card>

        <Divider style={styles.divider} />

        {/* Mood History */}
        <Text variant="titleMedium" style={styles.historyTitle}>
          Recent Entries
        </Text>
      </ScrollView>

      <FlatList
        data={moods.slice(0, 20)}
        renderItem={renderMoodItem}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text
            variant="bodyMedium"
            style={[styles.emptyText, { color: theme.colors.onSurfaceVariant }]}
          >
            No mood entries yet. Start tracking how you feel!
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 0,
  },
  scrollContent: {
    padding: 16,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 16,
  },
  statCard: {
    flex: 1,
  },
  statContent: {
    alignItems: 'center',
    paddingVertical: 8,
  },
  statEmoji: {
    fontSize: 24,
  },
  inputCard: {
    marginBottom: 16,
  },
  noteInput: {
    marginTop: 16,
  },
  submitButton: {
    marginTop: 16,
  },
  divider: {
    marginVertical: 16,
  },
  historyTitle: {
    marginBottom: 8,
  },
  listContent: {
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  moodCard: {
    marginBottom: 8,
  },
  moodCardContent: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  moodCardLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  moodEmoji: {
    fontSize: 32,
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 32,
  },
});
