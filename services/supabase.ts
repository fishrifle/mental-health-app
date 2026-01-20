import { createClient, SupabaseClient, User, Session } from '@supabase/supabase-js';
import * as SecureStore from 'expo-secure-store';
import { SupabaseUser } from '@/types';

// Supabase configuration
// Users should replace these with their own Supabase project credentials
const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL || '';
const SUPABASE_ANON_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY || '';

// Custom storage adapter using expo-secure-store
const ExpoSecureStoreAdapter = {
  getItem: async (key: string): Promise<string | null> => {
    try {
      return await SecureStore.getItemAsync(key);
    } catch {
      return null;
    }
  },
  setItem: async (key: string, value: string): Promise<void> => {
    try {
      await SecureStore.setItemAsync(key, value);
    } catch (error) {
      console.error('Error storing item:', error);
    }
  },
  removeItem: async (key: string): Promise<void> => {
    try {
      await SecureStore.deleteItemAsync(key);
    } catch (error) {
      console.error('Error removing item:', error);
    }
  },
};

class SupabaseService {
  private client: SupabaseClient | null = null;
  private initialized = false;

  initialize(url?: string, anonKey?: string): boolean {
    const supabaseUrl = url || SUPABASE_URL;
    const supabaseKey = anonKey || SUPABASE_ANON_KEY;

    if (!supabaseUrl || !supabaseKey) {
      console.warn('Supabase credentials not configured');
      return false;
    }

    try {
      this.client = createClient(supabaseUrl, supabaseKey, {
        auth: {
          storage: ExpoSecureStoreAdapter,
          autoRefreshToken: true,
          persistSession: true,
          detectSessionInUrl: false,
        },
      });
      this.initialized = true;
      return true;
    } catch (error) {
      console.error('Failed to initialize Supabase:', error);
      return false;
    }
  }

  isInitialized(): boolean {
    return this.initialized && this.client !== null;
  }

  getClient(): SupabaseClient | null {
    return this.client;
  }

  // Authentication methods
  async signUpWithEmail(email: string, password: string): Promise<{ user: SupabaseUser | null; error: string | null }> {
    if (!this.client) {
      return { user: null, error: 'Supabase not initialized' };
    }

    try {
      const { data, error } = await this.client.auth.signUp({
        email,
        password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user) {
        return {
          user: this.mapUser(data.user),
          error: null,
        };
      }

      return { user: null, error: 'Sign up failed' };
    } catch (error) {
      return { user: null, error: String(error) };
    }
  }

  async signInWithEmail(email: string, password: string): Promise<{ user: SupabaseUser | null; error: string | null }> {
    if (!this.client) {
      return { user: null, error: 'Supabase not initialized' };
    }

    try {
      const { data, error } = await this.client.auth.signInWithPassword({
        email,
        password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user) {
        return {
          user: this.mapUser(data.user),
          error: null,
        };
      }

      return { user: null, error: 'Sign in failed' };
    } catch (error) {
      return { user: null, error: String(error) };
    }
  }

  async signInAnonymously(): Promise<{ user: SupabaseUser | null; error: string | null }> {
    if (!this.client) {
      return { user: null, error: 'Supabase not initialized' };
    }

    try {
      const { data, error } = await this.client.auth.signInAnonymously();

      if (error) {
        return { user: null, error: error.message };
      }

      if (data.user) {
        return {
          user: this.mapUser(data.user),
          error: null,
        };
      }

      return { user: null, error: 'Anonymous sign in failed' };
    } catch (error) {
      return { user: null, error: String(error) };
    }
  }

  async signOut(): Promise<{ error: string | null }> {
    if (!this.client) {
      return { error: 'Supabase not initialized' };
    }

    try {
      const { error } = await this.client.auth.signOut();
      return { error: error?.message || null };
    } catch (error) {
      return { error: String(error) };
    }
  }

  async getCurrentUser(): Promise<SupabaseUser | null> {
    if (!this.client) return null;

    try {
      const { data: { user } } = await this.client.auth.getUser();
      return user ? this.mapUser(user) : null;
    } catch {
      return null;
    }
  }

  async getSession(): Promise<Session | null> {
    if (!this.client) return null;

    try {
      const { data: { session } } = await this.client.auth.getSession();
      return session;
    } catch {
      return null;
    }
  }

  onAuthStateChange(callback: (user: SupabaseUser | null) => void) {
    if (!this.client) return { unsubscribe: () => {} };

    const { data: { subscription } } = this.client.auth.onAuthStateChange(
      (event, session) => {
        callback(session?.user ? this.mapUser(session.user) : null);
      }
    );

    return { unsubscribe: () => subscription.unsubscribe() };
  }

  // Database operations for sync
  async upsertMoods(moods: any[]): Promise<{ error: string | null }> {
    if (!this.client) return { error: 'Supabase not initialized' };

    try {
      const { error } = await this.client
        .from('moods')
        .upsert(moods.map(m => ({
          id: m.id,
          user_id: (this.client as any).auth.getUser().then((r: any) => r.data.user?.id),
          level: m.level,
          note: m.note,
          tags: m.tags,
          created_at: new Date(m.createdAt).toISOString(),
        })), { onConflict: 'id' });

      return { error: error?.message || null };
    } catch (error) {
      return { error: String(error) };
    }
  }

  async fetchMoods(since?: number): Promise<{ data: any[] | null; error: string | null }> {
    if (!this.client) return { data: null, error: 'Supabase not initialized' };

    try {
      let query = this.client
        .from('moods')
        .select('*')
        .order('created_at', { ascending: false });

      if (since) {
        query = query.gte('updated_at', new Date(since).toISOString());
      }

      const { data, error } = await query;
      return { data, error: error?.message || null };
    } catch (error) {
      return { data: null, error: String(error) };
    }
  }

  async upsertJournalEntries(entries: any[]): Promise<{ error: string | null }> {
    if (!this.client) return { error: 'Supabase not initialized' };

    try {
      const user = await this.getCurrentUser();
      const { error } = await this.client
        .from('journal_entries')
        .upsert(entries.map(e => ({
          id: e.id,
          user_id: user?.id,
          title: e.title,
          body: e.body,
          mood_id: e.moodId,
          created_at: new Date(e.createdAt).toISOString(),
          updated_at: new Date(e.updatedAt).toISOString(),
        })), { onConflict: 'id' });

      return { error: error?.message || null };
    } catch (error) {
      return { error: String(error) };
    }
  }

  async fetchJournalEntries(since?: number): Promise<{ data: any[] | null; error: string | null }> {
    if (!this.client) return { data: null, error: 'Supabase not initialized' };

    try {
      let query = this.client
        .from('journal_entries')
        .select('*')
        .order('created_at', { ascending: false });

      if (since) {
        query = query.gte('updated_at', new Date(since).toISOString());
      }

      const { data, error } = await query;
      return { data, error: error?.message || null };
    } catch (error) {
      return { data: null, error: String(error) };
    }
  }

  async upsertBreathingSessions(sessions: any[]): Promise<{ error: string | null }> {
    if (!this.client) return { error: 'Supabase not initialized' };

    try {
      const user = await this.getCurrentUser();
      const { error } = await this.client
        .from('breathing_sessions')
        .upsert(sessions.map(s => ({
          id: s.id,
          user_id: user?.id,
          exercise_type: s.exerciseType,
          duration_seconds: s.durationSeconds,
          completed_at: new Date(s.completedAt).toISOString(),
        })), { onConflict: 'id' });

      return { error: error?.message || null };
    } catch (error) {
      return { error: String(error) };
    }
  }

  async fetchBreathingSessions(since?: number): Promise<{ data: any[] | null; error: string | null }> {
    if (!this.client) return { data: null, error: 'Supabase not initialized' };

    try {
      let query = this.client
        .from('breathing_sessions')
        .select('*')
        .order('completed_at', { ascending: false });

      if (since) {
        query = query.gte('completed_at', new Date(since).toISOString());
      }

      const { data, error } = await query;
      return { data, error: error?.message || null };
    } catch (error) {
      return { data: null, error: String(error) };
    }
  }

  private mapUser(user: User): SupabaseUser {
    return {
      id: user.id,
      email: user.email,
      isAnonymous: user.is_anonymous || false,
      createdAt: user.created_at,
    };
  }
}

export const supabaseService = new SupabaseService();
