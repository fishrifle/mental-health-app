import React, { useEffect } from 'react';
import { View, StyleSheet, Dimensions } from 'react-native';
import { Text, useTheme } from 'react-native-paper';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
  withSequence,
  Easing,
  runOnJS,
} from 'react-native-reanimated';
import * as Haptics from 'expo-haptics';
import { BreathingExercise } from '@/types';
import { BreathPhase, PHASE_LABELS } from '@/constants/breathing';

const { width } = Dimensions.get('window');
const CIRCLE_SIZE = width * 0.6;
const MIN_SCALE = 0.5;
const MAX_SCALE = 1;

interface BreathingCircleProps {
  exercise: BreathingExercise;
  isActive: boolean;
  onCycleComplete: () => void;
  onPhaseChange: (phase: BreathPhase) => void;
  currentPhase: BreathPhase;
}

export function BreathingCircle({
  exercise,
  isActive,
  onCycleComplete,
  onPhaseChange,
  currentPhase,
}: BreathingCircleProps) {
  const theme = useTheme();
  const scale = useSharedValue(MIN_SCALE);
  const opacity = useSharedValue(0.6);

  useEffect(() => {
    if (!isActive) {
      scale.value = withTiming(MIN_SCALE, { duration: 500 });
      opacity.value = withTiming(0.6, { duration: 500 });
      return;
    }

    const runCycle = () => {
      const { inhale, hold1, exhale, hold2 } = exercise;

      // Inhale - expand
      onPhaseChange('inhale');
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

      scale.value = withTiming(MAX_SCALE, {
        duration: inhale * 1000,
        easing: Easing.inOut(Easing.ease),
      });
      opacity.value = withTiming(1, { duration: inhale * 1000 });

      // Hold 1
      setTimeout(() => {
        if (!isActive) return;
        onPhaseChange('hold1');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }, inhale * 1000);

      // Exhale - contract
      setTimeout(() => {
        if (!isActive) return;
        onPhaseChange('exhale');
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

        scale.value = withTiming(MIN_SCALE, {
          duration: exhale * 1000,
          easing: Easing.inOut(Easing.ease),
        });
        opacity.value = withTiming(0.6, { duration: exhale * 1000 });
      }, (inhale + hold1) * 1000);

      // Hold 2
      if (hold2 > 0) {
        setTimeout(() => {
          if (!isActive) return;
          onPhaseChange('hold2');
          Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
        }, (inhale + hold1 + exhale) * 1000);
      }

      // Cycle complete
      const totalDuration = (inhale + hold1 + exhale + hold2) * 1000;
      setTimeout(() => {
        if (!isActive) return;
        onCycleComplete();
      }, totalDuration);
    };

    runCycle();

    // Set up interval for repeated cycles
    const totalDuration = (exercise.inhale + exercise.hold1 + exercise.exhale + exercise.hold2) * 1000;
    const interval = setInterval(runCycle, totalDuration);

    return () => clearInterval(interval);
  }, [isActive, exercise]);

  const animatedCircleStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    opacity: opacity.value,
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.circle,
          { backgroundColor: theme.colors.primary },
          animatedCircleStyle,
        ]}
      >
        <Text
          variant="headlineMedium"
          style={[styles.phaseText, { color: theme.colors.onPrimary }]}
        >
          {isActive ? PHASE_LABELS[currentPhase] : 'Ready'}
        </Text>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    height: CIRCLE_SIZE + 40,
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    borderRadius: CIRCLE_SIZE / 2,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseText: {
    fontWeight: '600',
  },
});
