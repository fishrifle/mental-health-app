// Mood Types
export interface MoodEntry {
  id: string;
  level: 1 | 2 | 3 | 4 | 5;
  note?: string;
  tags?: string[];
  createdAt: number;
  synced: boolean;
}

export type MoodLevel = 1 | 2 | 3 | 4 | 5;

export interface MoodInfo {
  level: MoodLevel;
  emoji: string;
  label: string;
  color: string;
}

// Journal Types
export interface JournalEntry {
  id: string;
  title?: string;
  body: string;
  moodId?: string;
  createdAt: number;
  updatedAt: number;
  synced: boolean;
}

// Breathing Types
export interface BreathingExercise {
  id: string;
  name: string;
  description: string;
  inhale: number;
  hold1: number;
  exhale: number;
  hold2: number;
  cycles: number;
}

export interface BreathingSession {
  id: string;
  exerciseType: string;
  durationSeconds: number;
  completedAt: number;
}

// Chat Types
export interface ChatMessage {
  id: string;
  conversationId: string;
  role: 'user' | 'assistant';
  content: string;
  createdAt: number;
  flaggedCrisis: boolean;
}

export interface Conversation {
  id: string;
  title?: string;
  createdAt: number;
  updatedAt: number;
}

// Resource Types
export interface Resource {
  id: string;
  title: string;
  content: string;
  category: ResourceCategory;
}

export type ResourceCategory =
  | 'understanding'
  | 'coping'
  | 'crisis'
  | 'selfcare';

// Settings Types
export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  notifications: boolean;
  reminderTime?: string;
  syncEnabled: boolean;
  claudeApiKey?: string;
  hasSeenDisclaimer: boolean;
}

// Supabase/Sync Types
export interface SyncState {
  isSyncing: boolean;
  lastSyncAt?: number;
  syncError?: string;
  isAuthenticated: boolean;
  user?: SupabaseUser;
}

export interface SupabaseUser {
  id: string;
  email?: string;
  isAnonymous: boolean;
  createdAt: string;
}

export interface SyncableItem {
  id: string;
  synced: boolean;
  updatedAt?: number;
  createdAt: number;
}

export type SyncConflictResolution = 'local' | 'remote' | 'latest';
