import { create } from 'zustand';
import { SyncState, SupabaseUser } from '@/types';
import { supabaseService } from '@/services/supabase';
import { syncService } from '@/services/sync';
import { databaseService } from '@/services/database';

interface SyncStore extends SyncState {
  // Actions
  initialize: () => Promise<void>;
  signUp: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signIn: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  signInAnonymously: () => Promise<{ success: boolean; error?: string }>;
  signOut: () => Promise<void>;
  syncNow: () => Promise<{ success: boolean; error?: string }>;
  setSupabaseCredentials: (url: string, anonKey: string) => Promise<boolean>;
  clearSyncError: () => void;
}

export const useSyncStore = create<SyncStore>((set, get) => ({
  // Initial state
  isSyncing: false,
  lastSyncAt: undefined,
  syncError: undefined,
  isAuthenticated: false,
  user: undefined,

  initialize: async () => {
    // Try to load Supabase credentials from settings
    const url = await databaseService.getSetting('supabaseUrl');
    const key = await databaseService.getSetting('supabaseAnonKey');

    if (url && key) {
      const initialized = supabaseService.initialize(url, key);
      if (initialized) {
        // Check for existing session
        const user = await supabaseService.getCurrentUser();
        if (user) {
          set({ isAuthenticated: true, user });

          // Load last sync time
          const lastSyncTime = await syncService.getLastSyncTime();
          if (lastSyncTime) {
            set({ lastSyncAt: lastSyncTime });
          }
        }

        // Set up auth state listener
        supabaseService.onAuthStateChange((user) => {
          set({
            isAuthenticated: !!user,
            user: user || undefined,
          });
        });
      }
    }
  },

  setSupabaseCredentials: async (url: string, anonKey: string) => {
    try {
      // Save credentials
      await databaseService.saveSetting('supabaseUrl', url);
      await databaseService.saveSetting('supabaseAnonKey', anonKey);

      // Initialize Supabase
      const initialized = supabaseService.initialize(url, anonKey);
      if (initialized) {
        // Set up auth state listener
        supabaseService.onAuthStateChange((user) => {
          set({
            isAuthenticated: !!user,
            user: user || undefined,
          });
        });
      }
      return initialized;
    } catch (error) {
      console.error('Failed to set Supabase credentials:', error);
      return false;
    }
  },

  signUp: async (email: string, password: string) => {
    set({ syncError: undefined });

    const { user, error } = await supabaseService.signUpWithEmail(email, password);

    if (error) {
      set({ syncError: error });
      return { success: false, error };
    }

    if (user) {
      set({ isAuthenticated: true, user });
      return { success: true };
    }

    return { success: false, error: 'Sign up failed' };
  },

  signIn: async (email: string, password: string) => {
    set({ syncError: undefined });

    const { user, error } = await supabaseService.signInWithEmail(email, password);

    if (error) {
      set({ syncError: error });
      return { success: false, error };
    }

    if (user) {
      set({ isAuthenticated: true, user });

      // Trigger initial sync after sign in
      get().syncNow();

      return { success: true };
    }

    return { success: false, error: 'Sign in failed' };
  },

  signInAnonymously: async () => {
    set({ syncError: undefined });

    const { user, error } = await supabaseService.signInAnonymously();

    if (error) {
      set({ syncError: error });
      return { success: false, error };
    }

    if (user) {
      set({ isAuthenticated: true, user });
      return { success: true };
    }

    return { success: false, error: 'Anonymous sign in failed' };
  },

  signOut: async () => {
    const { error } = await supabaseService.signOut();

    if (error) {
      set({ syncError: error });
    } else {
      set({
        isAuthenticated: false,
        user: undefined,
        lastSyncAt: undefined,
      });
    }
  },

  syncNow: async () => {
    const { isSyncing, isAuthenticated } = get();

    if (isSyncing) {
      return { success: false, error: 'Sync already in progress' };
    }

    if (!isAuthenticated) {
      return { success: false, error: 'Not authenticated' };
    }

    set({ isSyncing: true, syncError: undefined });

    try {
      const result = await syncService.syncAll();

      if (result.success) {
        set({
          isSyncing: false,
          lastSyncAt: Date.now(),
        });
        return { success: true };
      } else {
        set({
          isSyncing: false,
          syncError: result.error,
        });
        return { success: false, error: result.error };
      }
    } catch (error) {
      const errorMessage = String(error);
      set({
        isSyncing: false,
        syncError: errorMessage,
      });
      return { success: false, error: errorMessage };
    }
  },

  clearSyncError: () => {
    set({ syncError: undefined });
  },
}));
