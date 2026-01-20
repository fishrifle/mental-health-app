import React from 'react';
import { View, StyleSheet, Pressable } from 'react-native';
import { Text, useTheme, ActivityIndicator } from 'react-native-paper';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useSyncStore } from '@/stores/syncStore';

export function SyncStatus() {
  const theme = useTheme();
  const router = useRouter();
  const { isAuthenticated, isSyncing, lastSyncAt, syncError, user } = useSyncStore();

  // Don't show if not authenticated
  if (!isAuthenticated) {
    return null;
  }

  const formatLastSync = () => {
    if (!lastSyncAt) return 'Not synced yet';

    const now = Date.now();
    const diff = now - lastSyncAt;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <Pressable onPress={() => router.push('/settings')}>
      <View
        style={[
          styles.container,
          {
            backgroundColor: syncError
              ? theme.colors.errorContainer
              : theme.colors.surfaceVariant,
          },
        ]}
      >
        {isSyncing ? (
          <>
            <ActivityIndicator size="small" color={theme.colors.primary} />
            <Text
              variant="labelSmall"
              style={[styles.text, { color: theme.colors.onSurfaceVariant }]}
            >
              Syncing...
            </Text>
          </>
        ) : syncError ? (
          <>
            <MaterialCommunityIcons
              name="cloud-alert"
              size={16}
              color={theme.colors.error}
            />
            <Text
              variant="labelSmall"
              style={[styles.text, { color: theme.colors.error }]}
            >
              Sync error
            </Text>
          </>
        ) : (
          <>
            <MaterialCommunityIcons
              name="cloud-check"
              size={16}
              color={theme.colors.primary}
            />
            <Text
              variant="labelSmall"
              style={[styles.text, { color: theme.colors.onSurfaceVariant }]}
            >
              {formatLastSync()}
            </Text>
          </>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
    gap: 6,
  },
  text: {
    fontSize: 11,
  },
});
