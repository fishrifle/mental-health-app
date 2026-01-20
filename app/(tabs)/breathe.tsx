import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import {
  Text,
  Card,
  Button,
  useTheme,
  Chip,
  IconButton,
} from 'react-native-paper';
import { BreathingCircle } from '@/components/BreathingCircle';
import { BREATHING_EXERCISES, BreathPhase } from '@/constants/breathing';
import { BreathingExercise } from '@/types';
import * as db from '@/services/database';

export default function BreatheScreen() {
  const theme = useTheme();

  const [selectedExercise, setSelectedExercise] = useState<BreathingExercise>(
    BREATHING_EXERCISES[0]
  );
  const [isActive, setIsActive] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<BreathPhase>('rest');
  const [cyclesCompleted, setCyclesCompleted] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  // Timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive) {
      interval = setInterval(() => {
        setElapsedSeconds((s) => s + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isActive]);

  const handleStart = () => {
    setIsActive(true);
    setCyclesCompleted(0);
    setElapsedSeconds(0);
    setCurrentPhase('inhale');
  };

  const handleStop = async () => {
    setIsActive(false);
    setCurrentPhase('rest');

    // Save session if at least one cycle was completed
    if (cyclesCompleted > 0) {
      await db.addBreathingSession({
        exerciseType: selectedExercise.id,
        durationSeconds: elapsedSeconds,
        completedAt: Date.now(),
      });
    }
  };

  const handleCycleComplete = () => {
    setCyclesCompleted((c) => {
      const newCount = c + 1;
      if (newCount >= selectedExercise.cycles) {
        handleStop();
      }
      return newCount;
    });
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const cycleDuration =
    selectedExercise.inhale +
    selectedExercise.hold1 +
    selectedExercise.exhale +
    selectedExercise.hold2;

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
      contentContainerStyle={styles.content}
    >
      {/* Exercise Selection */}
      <Text variant="titleMedium" style={styles.sectionTitle}>
        Choose an Exercise
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.exerciseScroll}
      >
        {BREATHING_EXERCISES.map((exercise) => (
          <Chip
            key={exercise.id}
            selected={selectedExercise.id === exercise.id}
            onPress={() => !isActive && setSelectedExercise(exercise)}
            style={styles.exerciseChip}
            disabled={isActive}
          >
            {exercise.name}
          </Chip>
        ))}
      </ScrollView>

      {/* Exercise Info */}
      <Card style={styles.infoCard} mode="outlined">
        <Card.Content>
          <Text variant="titleMedium">{selectedExercise.name}</Text>
          <Text
            variant="bodyMedium"
            style={[styles.description, { color: theme.colors.onSurfaceVariant }]}
          >
            {selectedExercise.description}
          </Text>
          <View style={styles.timingRow}>
            <TimingBadge label="In" seconds={selectedExercise.inhale} theme={theme} />
            {selectedExercise.hold1 > 0 && (
              <TimingBadge label="Hold" seconds={selectedExercise.hold1} theme={theme} />
            )}
            <TimingBadge label="Out" seconds={selectedExercise.exhale} theme={theme} />
            {selectedExercise.hold2 > 0 && (
              <TimingBadge label="Hold" seconds={selectedExercise.hold2} theme={theme} />
            )}
          </View>
        </Card.Content>
      </Card>

      {/* Breathing Circle */}
      <BreathingCircle
        exercise={selectedExercise}
        isActive={isActive}
        onCycleComplete={handleCycleComplete}
        onPhaseChange={setCurrentPhase}
        currentPhase={currentPhase}
      />

      {/* Stats */}
      <View style={styles.statsRow}>
        <View style={styles.stat}>
          <Text variant="headlineSmall">{formatTime(elapsedSeconds)}</Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Time
          </Text>
        </View>
        <View style={styles.stat}>
          <Text variant="headlineSmall">
            {cyclesCompleted}/{selectedExercise.cycles}
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant }}
          >
            Cycles
          </Text>
        </View>
      </View>

      {/* Control Button */}
      <Button
        mode="contained"
        onPress={isActive ? handleStop : handleStart}
        style={styles.controlButton}
        contentStyle={styles.controlButtonContent}
        icon={isActive ? 'stop' : 'play'}
      >
        {isActive ? 'Stop' : 'Start'}
      </Button>

      {/* Instructions */}
      {!isActive && (
        <Text
          variant="bodySmall"
          style={[styles.instructions, { color: theme.colors.onSurfaceVariant }]}
        >
          Find a comfortable position, relax your shoulders, and follow the
          circle's rhythm. The circle expands as you breathe in and contracts as
          you breathe out.
        </Text>
      )}
    </ScrollView>
  );
}

function TimingBadge({
  label,
  seconds,
  theme,
}: {
  label: string;
  seconds: number;
  theme: ReturnType<typeof useTheme>;
}) {
  return (
    <View
      style={[styles.timingBadge, { backgroundColor: theme.colors.primaryContainer }]}
    >
      <Text variant="labelSmall" style={{ color: theme.colors.onPrimaryContainer }}>
        {label}
      </Text>
      <Text variant="titleMedium" style={{ color: theme.colors.onPrimaryContainer }}>
        {seconds}s
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: 16,
    alignItems: 'center',
  },
  sectionTitle: {
    alignSelf: 'flex-start',
    marginBottom: 12,
  },
  exerciseScroll: {
    alignSelf: 'flex-start',
    marginBottom: 16,
  },
  exerciseChip: {
    marginRight: 8,
  },
  infoCard: {
    width: '100%',
    marginBottom: 24,
  },
  description: {
    marginTop: 8,
    marginBottom: 16,
  },
  timingRow: {
    flexDirection: 'row',
    gap: 8,
  },
  timingBadge: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    gap: 48,
    marginTop: 24,
    marginBottom: 24,
  },
  stat: {
    alignItems: 'center',
  },
  controlButton: {
    width: 200,
    marginBottom: 24,
  },
  controlButtonContent: {
    paddingVertical: 8,
  },
  instructions: {
    textAlign: 'center',
    paddingHorizontal: 32,
  },
});
