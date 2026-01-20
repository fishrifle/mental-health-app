import React from 'react';
import { StyleSheet, Pressable } from 'react-native';
import { Card, Text, useTheme } from 'react-native-paper';
import { JournalEntry } from '@/types';

interface JournalCardProps {
  entry: JournalEntry;
  onPress: () => void;
}

export function JournalCard({ entry, onPress }: JournalCardProps) {
  const theme = useTheme();
  const date = new Date(entry.createdAt);

  // Preview of body text (first 100 chars)
  const preview = entry.body.length > 100
    ? entry.body.slice(0, 100) + '...'
    : entry.body;

  return (
    <Pressable onPress={onPress}>
      <Card style={styles.card} mode="outlined">
        <Card.Content>
          {entry.title && (
            <Text variant="titleMedium" numberOfLines={1}>
              {entry.title}
            </Text>
          )}
          <Text
            variant="bodySmall"
            style={[styles.date, { color: theme.colors.onSurfaceVariant }]}
          >
            {date.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: 'numeric',
              year: date.getFullYear() !== new Date().getFullYear() ? 'numeric' : undefined,
            })}
            {' '}
            {date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </Text>
          <Text
            variant="bodyMedium"
            numberOfLines={3}
            style={[styles.preview, { color: theme.colors.onSurfaceVariant }]}
          >
            {preview}
          </Text>
        </Card.Content>
      </Card>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    marginBottom: 12,
  },
  date: {
    marginTop: 4,
    marginBottom: 8,
  },
  preview: {
    lineHeight: 20,
  },
});
