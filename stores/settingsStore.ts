import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { AppSettings } from '@/types';
import * as db from '@/services/database';
import { claudeService } from '@/services/claude';

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  notifications: true,
  reminderTime: '20:00',
  syncEnabled: false,
  hasSeenDisclaimer: false,
};

interface SettingsState {
  settings: AppSettings;
  isLoading: boolean;
  error: string | null;

  // Actions
  loadSettings: () => Promise<void>;
  updateSetting: <K extends keyof AppSettings>(key: K, value: AppSettings[K]) => Promise<void>;
  setApiKey: (key: string) => Promise<void>;
  getApiKey: () => Promise<string | null>;
  clearApiKey: () => Promise<void>;
  markDisclaimerSeen: () => Promise<void>;
}

export const useSettingsStore = create<SettingsState>((set, get) => ({
  settings: DEFAULT_SETTINGS,
  isLoading: false,
  error: null,

  loadSettings: async () => {
    set({ isLoading: true, error: null });
    try {
      // Load each setting from database
      const theme = await db.getSetting('theme');
      const notifications = await db.getSetting('notifications');
      const reminderTime = await db.getSetting('reminderTime');
      const syncEnabled = await db.getSetting('syncEnabled');
      const hasSeenDisclaimer = await db.getSetting('hasSeenDisclaimer');

      const settings: AppSettings = {
        theme: (theme as AppSettings['theme']) || DEFAULT_SETTINGS.theme,
        notifications: notifications === 'true' || (notifications === null && DEFAULT_SETTINGS.notifications),
        reminderTime: reminderTime || DEFAULT_SETTINGS.reminderTime,
        syncEnabled: syncEnabled === 'true',
        hasSeenDisclaimer: hasSeenDisclaimer === 'true',
      };

      set({ settings, isLoading: false });

      // Initialize Claude service if API key exists
      const apiKey = await get().getApiKey();
      if (apiKey) {
        claudeService.initialize({ apiKey });
      }
    } catch (error) {
      set({ error: (error as Error).message, isLoading: false });
    }
  },

  updateSetting: async (key, value) => {
    set({ error: null });
    try {
      const stringValue = typeof value === 'boolean' ? String(value) : value as string;
      await db.setSetting(key, stringValue);
      set((state) => ({
        settings: { ...state.settings, [key]: value },
      }));
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  setApiKey: async (key) => {
    try {
      await SecureStore.setItemAsync('claude_api_key', key);
      claudeService.initialize({ apiKey: key });
    } catch (error) {
      set({ error: (error as Error).message });
      throw error;
    }
  },

  getApiKey: async () => {
    try {
      return await SecureStore.getItemAsync('claude_api_key');
    } catch {
      return null;
    }
  },

  clearApiKey: async () => {
    try {
      await SecureStore.deleteItemAsync('claude_api_key');
    } catch (error) {
      set({ error: (error as Error).message });
    }
  },

  markDisclaimerSeen: async () => {
    await get().updateSetting('hasSeenDisclaimer', true);
  },
}));
