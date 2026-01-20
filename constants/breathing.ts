import { BreathingExercise } from '@/types';

export const BREATHING_EXERCISES: BreathingExercise[] = [
  {
    id: 'box',
    name: 'Box Breathing',
    description: 'A calming technique used by Navy SEALs. Equal counts for inhale, hold, exhale, and hold.',
    inhale: 4,
    hold1: 4,
    exhale: 4,
    hold2: 4,
    cycles: 4,
  },
  {
    id: '478',
    name: '4-7-8 Relaxation',
    description: 'A natural tranquilizer for the nervous system. Great for falling asleep.',
    inhale: 4,
    hold1: 7,
    exhale: 8,
    hold2: 0,
    cycles: 4,
  },
  {
    id: 'deep',
    name: 'Deep Breathing',
    description: 'Simple deep breathing to reduce stress and increase oxygen flow.',
    inhale: 5,
    hold1: 2,
    exhale: 5,
    hold2: 0,
    cycles: 6,
  },
  {
    id: 'calm',
    name: 'Calming Breath',
    description: 'Extended exhale to activate the parasympathetic nervous system.',
    inhale: 4,
    hold1: 0,
    exhale: 8,
    hold2: 0,
    cycles: 5,
  },
];

export type BreathPhase = 'inhale' | 'hold1' | 'exhale' | 'hold2' | 'rest';

export const PHASE_LABELS: Record<BreathPhase, string> = {
  inhale: 'Breathe In',
  hold1: 'Hold',
  exhale: 'Breathe Out',
  hold2: 'Hold',
  rest: 'Rest',
};
