import React from 'react';
import { View, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Text, Card, useTheme, IconButton } from 'react-native-paper';
import { useRouter } from 'expo-router';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useMoodStore } from '@/stores/moodStore';
import { useJournalStore } from '@/stores/journalStore';
import { MOODS } from '@/constants/moods';
import { SyncStatus } from '@/components/SyncStatus';

export default function HomeScreen() {
  const theme = useTheme();
  const router = useRouter();

  const { moods, getTodaysMood, getAverageMood, getMoodStreak } = useMoodStore();
  const { entries } = useJournalStore();

  const todaysMood = getTodaysMood();
  const averageMood = getAverageMood(7);
  const streak = getMoodStreak();

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Get recent moods for mini chart
  const recentMoods = moods.slice(0, 7).reverse();

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text variant="headlineMedium">{getGreeting()}</Text>
          <Text
            variant="bodyLarge"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            How are you feeling today?
          </Text>
        </View>
        <View style={styles.headerRight}>
          <SyncStatus />
          <IconButton
            icon="cog-outline"
            size={24}
            onPress={() => router.push('/settings')}
          />
        </View>
      </View>

      {/* Today's Mood Card */}
      <Pressable onPress={() => router.push('/(tabs)/mood')}>
        <Card style={styles.moodCard} mode="elevated">
          <Card.Content style={styles.moodCardContent}>
            <View>
              <Text variant="titleMedium">Today's Mood</Text>
              {todaysMood ? (
                <View style={styles.moodDisplay}>
                  <Text style={styles.moodEmoji}>
                    {MOODS[todaysMood.level].emoji}
                  </Text>
                  <Text
                    variant="bodyLarge"
                    style={{ color: MOODS[todaysMood.level].color }}
                  >
                    {MOODS[todaysMood.level].label}
                  </Text>
                </View>
              ) : (
                <Text
                  variant="bodyMedium"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: 8 }}
                >
                  Tap to log your mood
                </Text>
              )}
            </View>
            <MaterialCommunityIcons
              name="chevron-right"
              size={24}
              color={theme.colors.onSurfaceVariant}
            />
          </Card.Content>
        </Card>
      </Pressable>

      {/* Stats Row */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard} mode="outlined">
          <Card.Content style={styles.statContent}>
            <Text variant="displaySmall" style={{ color: theme.colors.primary }}>
              {streak}
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Day Streak
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.statCard} mode="outlined">
          <Card.Content style={styles.statContent}>
            <Text variant="displaySmall" style={{ color: theme.colors.primary }}>
              {averageMood ? averageMood.toFixed(1) : '-'}
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Avg Mood
            </Text>
          </Card.Content>
        </Card>

        <Card style={styles.statCard} mode="outlined">
          <Card.Content style={styles.statContent}>
            <Text variant="displaySmall" style={{ color: theme.colors.primary }}>
              {entries.length}
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant }}
            >
              Entries
            </Text>
          </Card.Content>
        </Card>
      </View>

      {/* Mini Mood Chart */}
      {recentMoods.length > 0 && (
        <Card style={styles.chartCard} mode="outlined">
          <Card.Content>
            <Text variant="titleMedium" style={styles.chartTitle}>
              Last 7 Days
            </Text>
            <View style={styles.miniChart}>
              {recentMoods.map((mood, index) => (
                <View key={mood.id} style={styles.miniChartBar}>
                  <View
                    style={[
                      styles.bar,
                      {
                        height: (mood.level / 5) * 60,
                        backgroundColor: MOODS[mood.level].color,
                      },
                    ]}
                  />
                  <Text
                    variant="labelSmall"
                    style={{ color: theme.colors.onSurfaceVariant }}
                  >
                    {new Date(mood.createdAt).toLocaleDateString('en', {
                      weekday: 'narrow',
                    })}
                  </Text>
                </View>
              ))}
            </View>
          </Card.Content>
        </Card>
      )}

      {/* Quick Actions */}
      <Text variant="titleMedium" style={styles.sectionTitle}>
        Quick Actions
      </Text>
      <View style={styles.actionsGrid}>
        <QuickAction
          icon="emoticon-outline"
          label="Log Mood"
          color={theme.colors.primary}
          onPress={() => router.push('/(tabs)/mood')}
          theme={theme}
        />
        <QuickAction
          icon="book-outline"
          label="Journal"
          color="#22C55E"
          onPress={() => router.push('/(tabs)/journal')}
          theme={theme}
        />
        <QuickAction
          icon="weather-windy"
          label="Breathe"
          color="#3B82F6"
          onPress={() => router.push('/(tabs)/breathe')}
          theme={theme}
        />
        <QuickAction
          icon="chat-outline"
          label="Talk"
          color="#EC4899"
          onPress={() => router.push('/(tabs)/chat')}
          theme={theme}
        />
      </View>

      {/* Recent Journal Entry */}
      {entries.length > 0 && (
        <>
          <Text variant="titleMedium" style={styles.sectionTitle}>
            Latest Entry
          </Text>
          <Pressable onPress={() => router.push(`/entry/${entries[0].id}`)}>
            <Card style={styles.journalCard} mode="outlined">
              <Card.Content>
                {entries[0].title && (
                  <Text variant="titleSmall" numberOfLines={1}>
                    {entries[0].title}
                  </Text>
                )}
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant, marginTop: 4 }}
                >
                  {new Date(entries[0].createdAt).toLocaleDateString()}
                </Text>
                <Text
                  variant="bodyMedium"
                  numberOfLines={2}
                  style={{ marginTop: 8, color: theme.colors.onSurfaceVariant }}
                >
                  {entries[0].body}
                </Text>
              </Card.Content>
            </Card>
          </Pressable>
        </>
      )}
    </ScrollView>
  );
}

function QuickAction({
  icon,
  label,
  color,
  onPress,
  theme,
}: {
  icon: string;
  label: string;
  color: string;
  onPress: () => void;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <Pressable onPress={onPress} style={styles.actionButton}>
      <View
        style={[
          styles.actionIcon,
          { backgroundColor: color + '20' },
        ]}
      >
        <MaterialCommunityIcons
          name={icon as keyof typeof MaterialCommunityIcons.glyphMap}
          size={28}
          color={color}
        />
      </View>
      <Text variant="labelMedium">{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 20,
  },
  headerRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  moodCard: {
    marginBottom: 16,
  },
  moodCardContent: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  moodDisplay: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 8,
  },
  moodEmoji: {
    fontSize: 32,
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
    paddingVertical: 12,
  },
  chartCard: {
    marginBottom: 20,
  },
  chartTitle: {
    marginBottom: 16,
  },
  miniChart: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'flex-end',
    height: 80,
  },
  miniChartBar: {
    alignItems: 'center',
    gap: 4,
  },
  bar: {
    width: 24,
    borderRadius: 4,
    minHeight: 4,
  },
  sectionTitle: {
    marginBottom: 12,
    marginTop: 8,
  },
  actionsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginBottom: 8,
  },
  actionButton: {
    width: '22%',
    alignItems: 'center',
    gap: 6,
  },
  actionIcon: {
    width: 56,
    height: 56,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  journalCard: {
    marginBottom: 16,
  },
});
