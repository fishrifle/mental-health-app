import { create } from 'zustand';
import { MoodEntry, MoodLevel } from '@/types';
import * as db from '@/services/database';

interface MoodState {
  moods: MoodEntry[];
  isLoading: boolean;
  error: string | null;

  // Actions
  loadMoods: () => Promise<void>;
  addMood: (level: MoodLevel, note?: string, tags?: string[]) => Promise<MoodEntry>;
  deleteMood: (id: string) => Promise<void>;
  getMoodsByRange: (startDate: number, endDate: number) => Promise<MoodEntry[]>;
  getTodaysMood: () => MoodEntry | undefined;
  getAverageMood: (days: number) => number | null;
  getMoodStreak: () => number;
}

export const useMoodStore = create<MoodState>((set, get) => ({
  moods: [],
  isLoading: false,
  error: null,

  loadMoods: async () => {
    set({ isLoading: true, error: null });
    try {
      const moods = await db.getMoods(100);
      set({ moods, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  addMood: async (level, note, tags) => {
    set({ error: null });
    try {
      const mood = await db.addMood({
        level,
        note,
        tags,
        createdAt: Date.now(),
      });
      set((state) => ({ moods: [mood, ...state.moods] }));
      return mood;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  deleteMood: async (id) => {
    set({ error: null });
    try {
      await db.deleteMood(id);
      set((state) => ({ moods: state.moods.filter((m) => m.id !== id) }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  getMoodsByRange: async (startDate, endDate) => {
    return db.getMoodsByDateRange(startDate, endDate);
  },

  getTodaysMood: () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayStart = today.getTime();

    return get().moods.find((mood) => mood.createdAt >= todayStart);
  },

  getAverageMood: (days) => {
    const cutoff = Date.now() - days * 24 * 60 * 60 * 1000;
    const recentMoods = get().moods.filter((m) => m.createdAt >= cutoff);

    if (recentMoods.length === 0) return null;

    const sum = recentMoods.reduce((acc, m) => acc + m.level, 0);
    return sum / recentMoods.length;
  },

  getMoodStreak: () => {
    const { moods } = get();
    if (moods.length === 0) return 0;

    let streak = 0;
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let i = 0; i <= 365; i++) {
      const checkDate = new Date(today);
      checkDate.setDate(checkDate.getDate() - i);
      const dayStart = checkDate.getTime();
      const dayEnd = dayStart + 24 * 60 * 60 * 1000;

      const hasMood = moods.some((m) => m.createdAt >= dayStart && m.createdAt < dayEnd);

      if (hasMood) {
        streak++;
      } else if (i > 0) {
        // Allow missing today, but break on other missing days
        break;
      }
    }

    return streak;
  },
}));
