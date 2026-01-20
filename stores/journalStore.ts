import { create } from 'zustand';
import { JournalEntry } from '@/types';
import * as db from '@/services/database';

interface JournalState {
  entries: JournalEntry[];
  isLoading: boolean;
  error: string | null;

  // Actions
  loadEntries: () => Promise<void>;
  addEntry: (body: string, title?: string, moodId?: string) => Promise<JournalEntry>;
  updateEntry: (id: string, updates: { title?: string; body?: string; moodId?: string }) => Promise<void>;
  deleteEntry: (id: string) => Promise<void>;
  getEntry: (id: string) => Promise<JournalEntry | null>;
  searchEntries: (query: string) => Promise<JournalEntry[]>;
}

export const useJournalStore = create<JournalState>((set) => ({
  entries: [],
  isLoading: false,
  error: null,

  loadEntries: async () => {
    set({ isLoading: true, error: null });
    try {
      const entries = await db.getJournalEntries(100);
      set({ entries, isLoading: false });
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  addEntry: async (body, title, moodId) => {
    set({ error: null });
    try {
      const entry = await db.addJournalEntry({
        body,
        title,
        moodId,
        createdAt: Date.now(),
      });
      set((state) => ({ entries: [entry, ...state.entries] }));
      return entry;
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  updateEntry: async (id, updates) => {
    set({ error: null });
    try {
      await db.updateJournalEntry(id, updates);
      set((state) => ({
        entries: state.entries.map((e) =>
          e.id === id ? { ...e, ...updates, updatedAt: Date.now() } : e
        ),
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  deleteEntry: async (id) => {
    set({ error: null });
    try {
      await db.deleteJournalEntry(id);
      set((state) => ({ entries: state.entries.filter((e) => e.id !== id) }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  getEntry: async (id) => {
    return db.getJournalEntry(id);
  },

  searchEntries: async (query) => {
    if (!query.trim()) return [];
    return db.searchJournalEntries(query);
  },
}));
