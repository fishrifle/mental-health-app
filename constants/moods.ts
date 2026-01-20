import { MoodInfo, MoodLevel } from '@/types';

export const MOODS: Record<MoodLevel, MoodInfo> = {
  1: {
    level: 1,
    emoji: '😢',
    label: 'Very Bad',
    color: '#EF4444',
  },
  2: {
    level: 2,
    emoji: '😔',
    label: 'Bad',
    color: '#F97316',
  },
  3: {
    level: 3,
    emoji: '😐',
    label: 'Okay',
    color: '#EAB308',
  },
  4: {
    level: 4,
    emoji: '🙂',
    label: 'Good',
    color: '#84CC16',
  },
  5: {
    level: 5,
    emoji: '😄',
    label: 'Great',
    color: '#22C55E',
  },
};

export const getMoodInfo = (level: MoodLevel): MoodInfo => MOODS[level];

export const MOOD_LEVELS: MoodLevel[] = [1, 2, 3, 4, 5];
