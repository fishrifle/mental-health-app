import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import * as Haptics from 'expo-haptics';
import Animated, {
  useAnimatedStyle,
  withSpring,
  useSharedValue,
} from 'react-native-reanimated';
import { MoodLevel } from '@/types';
import { MOODS, MOOD_LEVELS } from '@/constants/moods';

interface MoodPickerProps {
  selectedMood: MoodLevel | null;
  onSelect: (mood: MoodLevel) => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function MoodPicker({ selectedMood, onSelect }: MoodPickerProps) {
  const theme = useTheme();

  const handleSelect = (level: MoodLevel) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onSelect(level);
  };

  return (
    <View style={styles.container}>
      <Text variant="titleMedium" style={styles.label}>
        How are you feeling?
      </Text>
      <View style={styles.moodRow}>
        {MOOD_LEVELS.map((level) => {
          const mood = MOODS[level];
          const isSelected = selectedMood === level;

          return (
            <MoodButton
              key={level}
              emoji={mood.emoji}
              label={mood.label}
              color={mood.color}
              isSelected={isSelected}
              onPress={() => handleSelect(level)}
            />
          );
        })}
      </View>
      {selectedMood && (
        <Text
          variant="bodyLarge"
          style={[styles.selectedLabel, { color: MOODS[selectedMood].color }]}
        >
          {MOODS[selectedMood].label}
        </Text>
      )}
    </View>
  );
}

interface MoodButtonProps {
  emoji: string;
  label: string;
  color: string;
  isSelected: boolean;
  onPress: () => void;
}

function MoodButton({ emoji, color, isSelected, onPress }: MoodButtonProps) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: withSpring(scale.value) }],
  }));

  const handlePressIn = () => {
    scale.value = 0.9;
  };

  const handlePressOut = () => {
    scale.value = isSelected ? 1.1 : 1;
  };

  React.useEffect(() => {
    scale.value = isSelected ? 1.1 : 1;
  }, [isSelected]);

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.moodButton,
        animatedStyle,
        isSelected && { backgroundColor: color + '30', borderColor: color },
      ]}
    >
      <Text style={styles.emoji}>{emoji}</Text>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  label: {
    marginBottom: 16,
  },
  moodRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    width: '100%',
  },
  moodButton: {
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: 'transparent',
  },
  emoji: {
    fontSize: 32,
  },
  selectedLabel: {
    marginTop: 16,
    fontWeight: '600',
  },
});
