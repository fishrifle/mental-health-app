import { supabaseService } from './supabase';
import { databaseService } from './database';
import { MoodEntry, JournalEntry, BreathingSession, SyncConflictResolution } from '@/types';

interface SyncResult {
  success: boolean;
  error?: string;
  syncedMoods: number;
  syncedJournals: number;
  syncedBreathing: number;
}

class SyncService {
  private isSyncing = false;
  private lastSyncTimestamp: number | null = null;
  private conflictResolution: SyncConflictResolution = 'latest';

  setConflictResolution(resolution: SyncConflictResolution) {
    this.conflictResolution = resolution;
  }

  async getLastSyncTime(): Promise<number | null> {
    if (this.lastSyncTimestamp) return this.lastSyncTimestamp;

    try {
      const stored = await databaseService.getSetting('lastSyncTime');
      return stored ? parseInt(stored, 10) : null;
    } catch {
      return null;
    }
  }

  async setLastSyncTime(timestamp: number): Promise<void> {
    this.lastSyncTimestamp = timestamp;
    await databaseService.saveSetting('lastSyncTime', timestamp.toString());
  }

  async syncAll(): Promise<SyncResult> {
    if (this.isSyncing) {
      return {
        success: false,
        error: 'Sync already in progress',
        syncedMoods: 0,
        syncedJournals: 0,
        syncedBreathing: 0,
      };
    }

    if (!supabaseService.isInitialized()) {
      return {
        success: false,
        error: 'Supabase not initialized',
        syncedMoods: 0,
        syncedJournals: 0,
        syncedBreathing: 0,
      };
    }

    const user = await supabaseService.getCurrentUser();
    if (!user) {
      return {
        success: false,
        error: 'Not authenticated',
        syncedMoods: 0,
        syncedJournals: 0,
        syncedBreathing: 0,
      };
    }

    this.isSyncing = true;
    const lastSync = await this.getLastSyncTime();

    try {
      // Sync moods
      const moodsResult = await this.syncMoods(lastSync);

      // Sync journal entries
      const journalResult = await this.syncJournalEntries(lastSync);

      // Sync breathing sessions
      const breathingResult = await this.syncBreathingSessions(lastSync);

      // Update last sync time
      await this.setLastSyncTime(Date.now());

      return {
        success: true,
        syncedMoods: moodsResult.count,
        syncedJournals: journalResult.count,
        syncedBreathing: breathingResult.count,
      };
    } catch (error) {
      return {
        success: false,
        error: String(error),
        syncedMoods: 0,
        syncedJournals: 0,
        syncedBreathing: 0,
      };
    } finally {
      this.isSyncing = false;
    }
  }

  private async syncMoods(lastSync: number | null): Promise<{ count: number; error?: string }> {
    try {
      // Get local unsynced moods
      const localMoods = await databaseService.getMoods();
      const unsyncedMoods = localMoods.filter(m => !m.synced);

      // Push local changes to remote
      if (unsyncedMoods.length > 0) {
        const { error } = await supabaseService.upsertMoods(unsyncedMoods);
        if (error) {
          console.error('Error pushing moods:', error);
        } else {
          // Mark as synced locally
          for (const mood of unsyncedMoods) {
            await databaseService.updateMoodSynced(mood.id, true);
          }
        }
      }

      // Pull remote changes
      const { data: remoteMoods, error: fetchError } = await supabaseService.fetchMoods(lastSync || undefined);

      if (fetchError) {
        console.error('Error fetching moods:', fetchError);
        return { count: unsyncedMoods.length };
      }

      // Merge remote moods into local
      if (remoteMoods && remoteMoods.length > 0) {
        for (const remoteMood of remoteMoods) {
          const localMood = localMoods.find(m => m.id === remoteMood.id);

          if (!localMood) {
            // New remote mood - add locally
            await databaseService.saveMood({
              id: remoteMood.id,
              level: remoteMood.level,
              note: remoteMood.note,
              tags: remoteMood.tags,
              createdAt: new Date(remoteMood.created_at).getTime(),
              synced: true,
            });
          } else if (this.shouldUseRemote(localMood.createdAt, new Date(remoteMood.updated_at || remoteMood.created_at).getTime())) {
            // Remote is newer - update local
            await databaseService.updateMood(remoteMood.id, {
              level: remoteMood.level,
              note: remoteMood.note,
            });
            await databaseService.updateMoodSynced(remoteMood.id, true);
          }
        }
      }

      return { count: unsyncedMoods.length + (remoteMoods?.length || 0) };
    } catch (error) {
      return { count: 0, error: String(error) };
    }
  }

  private async syncJournalEntries(lastSync: number | null): Promise<{ count: number; error?: string }> {
    try {
      // Get local unsynced entries
      const localEntries = await databaseService.getJournalEntries();
      const unsyncedEntries = localEntries.filter(e => !e.synced);

      // Push local changes to remote
      if (unsyncedEntries.length > 0) {
        const { error } = await supabaseService.upsertJournalEntries(unsyncedEntries);
        if (error) {
          console.error('Error pushing journal entries:', error);
        } else {
          // Mark as synced locally
          for (const entry of unsyncedEntries) {
            await databaseService.updateJournalEntrySynced(entry.id, true);
          }
        }
      }

      // Pull remote changes
      const { data: remoteEntries, error: fetchError } = await supabaseService.fetchJournalEntries(lastSync || undefined);

      if (fetchError) {
        console.error('Error fetching journal entries:', fetchError);
        return { count: unsyncedEntries.length };
      }

      // Merge remote entries into local
      if (remoteEntries && remoteEntries.length > 0) {
        for (const remoteEntry of remoteEntries) {
          const localEntry = localEntries.find(e => e.id === remoteEntry.id);

          if (!localEntry) {
            // New remote entry - add locally
            await databaseService.saveJournalEntry({
              id: remoteEntry.id,
              title: remoteEntry.title,
              body: remoteEntry.body,
              moodId: remoteEntry.mood_id,
              createdAt: new Date(remoteEntry.created_at).getTime(),
              updatedAt: new Date(remoteEntry.updated_at).getTime(),
              synced: true,
            });
          } else if (this.shouldUseRemote(localEntry.updatedAt, new Date(remoteEntry.updated_at).getTime())) {
            // Remote is newer - update local
            await databaseService.updateJournalEntry(remoteEntry.id, {
              title: remoteEntry.title,
              body: remoteEntry.body,
            });
            await databaseService.updateJournalEntrySynced(remoteEntry.id, true);
          }
        }
      }

      return { count: unsyncedEntries.length + (remoteEntries?.length || 0) };
    } catch (error) {
      return { count: 0, error: String(error) };
    }
  }

  private async syncBreathingSessions(lastSync: number | null): Promise<{ count: number; error?: string }> {
    try {
      // Get local sessions (breathing sessions are immutable, so we just push new ones)
      const localSessions = await databaseService.getBreathingSessions();

      // For simplicity, push all sessions and let Supabase handle duplicates
      if (localSessions.length > 0) {
        const { error } = await supabaseService.upsertBreathingSessions(localSessions);
        if (error) {
          console.error('Error pushing breathing sessions:', error);
        }
      }

      // Pull remote sessions
      const { data: remoteSessions, error: fetchError } = await supabaseService.fetchBreathingSessions(lastSync || undefined);

      if (fetchError) {
        console.error('Error fetching breathing sessions:', fetchError);
        return { count: 0 };
      }

      // Add any remote sessions not in local
      let addedCount = 0;
      if (remoteSessions && remoteSessions.length > 0) {
        for (const remoteSession of remoteSessions) {
          const exists = localSessions.some(s => s.id === remoteSession.id);
          if (!exists) {
            await databaseService.saveBreathingSession({
              id: remoteSession.id,
              exerciseType: remoteSession.exercise_type,
              durationSeconds: remoteSession.duration_seconds,
              completedAt: new Date(remoteSession.completed_at).getTime(),
            });
            addedCount++;
          }
        }
      }

      return { count: addedCount };
    } catch (error) {
      return { count: 0, error: String(error) };
    }
  }

  private shouldUseRemote(localTimestamp: number, remoteTimestamp: number): boolean {
    switch (this.conflictResolution) {
      case 'remote':
        return true;
      case 'local':
        return false;
      case 'latest':
      default:
        return remoteTimestamp > localTimestamp;
    }
  }

  // Real-time sync subscription
  subscribeToChanges(onMoodChange: () => void, onJournalChange: () => void) {
    const client = supabaseService.getClient();
    if (!client) return { unsubscribe: () => {} };

    const moodSubscription = client
      .channel('moods-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'moods' }, () => {
        onMoodChange();
      })
      .subscribe();

    const journalSubscription = client
      .channel('journal-changes')
      .on('postgres_changes', { event: '*', schema: 'public', table: 'journal_entries' }, () => {
        onJournalChange();
      })
      .subscribe();

    return {
      unsubscribe: () => {
        moodSubscription.unsubscribe();
        journalSubscription.unsubscribe();
      },
    };
  }
}

export const syncService = new SyncService();
