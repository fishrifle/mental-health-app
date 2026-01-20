import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Alert } from 'react-native';
import {
  Text,
  List,
  Switch,
  useTheme,
  Divider,
  TextInput,
  Button,
  RadioButton,
  Snackbar,
  ActivityIndicator,
  SegmentedButtons,
} from 'react-native-paper';
import { useSettingsStore } from '@/stores/settingsStore';
import { useSyncStore } from '@/stores/syncStore';
import { claudeService } from '@/services/claude';
import { supabaseService } from '@/services/supabase';

export default function SettingsScreen() {
  const theme = useTheme();
  const {
    settings,
    updateSetting,
    setApiKey,
    getApiKey,
    clearApiKey,
  } = useSettingsStore();

  const {
    isAuthenticated,
    user,
    isSyncing,
    lastSyncAt,
    syncError,
    initialize: initSync,
    signUp,
    signIn,
    signInAnonymously,
    signOut,
    syncNow,
    setSupabaseCredentials,
    clearSyncError,
  } = useSyncStore();

  const [apiKeyInput, setApiKeyInput] = useState('');
  const [hasApiKey, setHasApiKey] = useState(false);
  const [showApiKey, setShowApiKey] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');

  // Supabase state
  const [supabaseUrl, setSupabaseUrl] = useState('');
  const [supabaseAnonKey, setSupabaseAnonKey] = useState('');
  const [showSupabaseKey, setShowSupabaseKey] = useState(false);
  const [authMode, setAuthMode] = useState<'signin' | 'signup'>('signin');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [isAuthLoading, setIsAuthLoading] = useState(false);
  const [supabaseConfigured, setSupabaseConfigured] = useState(false);

  useEffect(() => {
    checkApiKey();
    initSync().then(() => {
      setSupabaseConfigured(supabaseService.isInitialized());
    });
  }, []);

  const checkApiKey = async () => {
    const key = await getApiKey();
    setHasApiKey(!!key);
    if (key) {
      setApiKeyInput(key);
    }
  };

  const handleSaveApiKey = async () => {
    if (!apiKeyInput.trim()) {
      setSnackbarMessage('Please enter an API key');
      return;
    }

    setIsSaving(true);
    try {
      await setApiKey(apiKeyInput.trim());
      setHasApiKey(true);
      setSnackbarMessage('API key saved successfully');
    } catch (error) {
      setSnackbarMessage('Failed to save API key');
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearApiKey = () => {
    Alert.alert(
      'Clear API Key',
      'Are you sure you want to remove your API key? You won\'t be able to use the AI therapist until you add a new one.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: async () => {
            await clearApiKey();
            setApiKeyInput('');
            setHasApiKey(false);
            setSnackbarMessage('API key removed');
          },
        },
      ]
    );
  };

  // Supabase handlers
  const handleConfigureSupabase = async () => {
    if (!supabaseUrl.trim() || !supabaseAnonKey.trim()) {
      setSnackbarMessage('Please enter both Supabase URL and anon key');
      return;
    }

    setIsSaving(true);
    try {
      const success = await setSupabaseCredentials(supabaseUrl.trim(), supabaseAnonKey.trim());
      if (success) {
        setSupabaseConfigured(true);
        setSnackbarMessage('Supabase configured successfully');
      } else {
        setSnackbarMessage('Failed to configure Supabase');
      }
    } catch (error) {
      setSnackbarMessage('Failed to configure Supabase');
    } finally {
      setIsSaving(false);
    }
  };

  const handleAuth = async () => {
    if (!authEmail.trim() || !authPassword.trim()) {
      setSnackbarMessage('Please enter email and password');
      return;
    }

    setIsAuthLoading(true);
    try {
      const result = authMode === 'signup'
        ? await signUp(authEmail.trim(), authPassword.trim())
        : await signIn(authEmail.trim(), authPassword.trim());

      if (result.success) {
        setSnackbarMessage(authMode === 'signup' ? 'Account created!' : 'Signed in!');
        setAuthEmail('');
        setAuthPassword('');
      } else {
        setSnackbarMessage(result.error || 'Authentication failed');
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignInAnonymously = async () => {
    setIsAuthLoading(true);
    try {
      const result = await signInAnonymously();
      if (result.success) {
        setSnackbarMessage('Signed in anonymously');
      } else {
        setSnackbarMessage(result.error || 'Anonymous sign in failed');
      }
    } finally {
      setIsAuthLoading(false);
    }
  };

  const handleSignOut = async () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out? Your local data will remain on this device.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            await signOut();
            setSnackbarMessage('Signed out');
          },
        },
      ]
    );
  };

  const handleSync = async () => {
    const result = await syncNow();
    if (result.success) {
      setSnackbarMessage('Sync completed');
    } else {
      setSnackbarMessage(result.error || 'Sync failed');
    }
  };

  const formatLastSync = (timestamp?: number) => {
    if (!timestamp) return 'Never';
    const date = new Date(timestamp);
    return date.toLocaleString();
  };

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: theme.colors.background }]}
    >
      {/* Appearance */}
      <List.Section>
        <List.Subheader>Appearance</List.Subheader>

        <List.Item
          title="Theme"
          description={
            settings.theme === 'system'
              ? 'System default'
              : settings.theme === 'dark'
              ? 'Dark mode'
              : 'Light mode'
          }
          left={(props) => <List.Icon {...props} icon="brightness-6" />}
        />
        <View style={styles.radioGroup}>
          <RadioButton.Group
            onValueChange={(value) =>
              updateSetting('theme', value as 'light' | 'dark' | 'system')
            }
            value={settings.theme}
          >
            <View style={styles.radioRow}>
              <RadioButton.Item label="System" value="system" />
              <RadioButton.Item label="Light" value="light" />
              <RadioButton.Item label="Dark" value="dark" />
            </View>
          </RadioButton.Group>
        </View>
      </List.Section>

      <Divider />

      {/* Notifications */}
      <List.Section>
        <List.Subheader>Notifications</List.Subheader>

        <List.Item
          title="Daily Reminders"
          description="Get reminded to log your mood"
          left={(props) => <List.Icon {...props} icon="bell-outline" />}
          right={() => (
            <Switch
              value={settings.notifications}
              onValueChange={(value) => updateSetting('notifications', value)}
            />
          )}
        />
      </List.Section>

      <Divider />

      {/* AI Therapist */}
      <List.Section>
        <List.Subheader>AI Therapist</List.Subheader>

        <View style={styles.apiKeySection}>
          <Text variant="bodyMedium" style={{ marginBottom: 8 }}>
            Claude API Key
          </Text>
          <Text
            variant="bodySmall"
            style={{ color: theme.colors.onSurfaceVariant, marginBottom: 12 }}
          >
            Get your API key from console.anthropic.com
          </Text>

          <TextInput
            mode="outlined"
            label="API Key"
            value={apiKeyInput}
            onChangeText={setApiKeyInput}
            secureTextEntry={!showApiKey}
            right={
              <TextInput.Icon
                icon={showApiKey ? 'eye-off' : 'eye'}
                onPress={() => setShowApiKey(!showApiKey)}
              />
            }
            style={styles.apiKeyInput}
          />

          <View style={styles.apiKeyButtons}>
            <Button
              mode="contained"
              onPress={handleSaveApiKey}
              loading={isSaving}
              disabled={isSaving}
              style={styles.saveButton}
            >
              Save Key
            </Button>
            {hasApiKey && (
              <Button
                mode="outlined"
                onPress={handleClearApiKey}
                textColor={theme.colors.error}
              >
                Clear
              </Button>
            )}
          </View>

          {hasApiKey && claudeService.isInitialized() && (
            <View style={styles.statusRow}>
              <List.Icon icon="check-circle" color={theme.colors.primary} />
              <Text
                variant="bodySmall"
                style={{ color: theme.colors.primary }}
              >
                API key configured and ready
              </Text>
            </View>
          )}
        </View>
      </List.Section>

      <Divider />

      {/* Cloud Sync */}
      <List.Section>
        <List.Subheader>Cloud Sync (Supabase)</List.Subheader>

        {!supabaseConfigured ? (
          // Supabase Configuration
          <View style={styles.apiKeySection}>
            <Text variant="bodyMedium" style={{ marginBottom: 8 }}>
              Configure Supabase
            </Text>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginBottom: 12 }}
            >
              Set up cloud sync by adding your Supabase project URL and anon key from supabase.com
            </Text>

            <TextInput
              mode="outlined"
              label="Supabase URL"
              value={supabaseUrl}
              onChangeText={setSupabaseUrl}
              placeholder="https://your-project.supabase.co"
              style={styles.apiKeyInput}
            />

            <TextInput
              mode="outlined"
              label="Anon Key"
              value={supabaseAnonKey}
              onChangeText={setSupabaseAnonKey}
              secureTextEntry={!showSupabaseKey}
              right={
                <TextInput.Icon
                  icon={showSupabaseKey ? 'eye-off' : 'eye'}
                  onPress={() => setShowSupabaseKey(!showSupabaseKey)}
                />
              }
              style={styles.apiKeyInput}
            />

            <Button
              mode="contained"
              onPress={handleConfigureSupabase}
              loading={isSaving}
              disabled={isSaving}
            >
              Configure Supabase
            </Button>
          </View>
        ) : !isAuthenticated ? (
          // Authentication
          <View style={styles.apiKeySection}>
            <SegmentedButtons
              value={authMode}
              onValueChange={(value) => setAuthMode(value as 'signin' | 'signup')}
              buttons={[
                { value: 'signin', label: 'Sign In' },
                { value: 'signup', label: 'Sign Up' },
              ]}
              style={{ marginBottom: 16 }}
            />

            <TextInput
              mode="outlined"
              label="Email"
              value={authEmail}
              onChangeText={setAuthEmail}
              keyboardType="email-address"
              autoCapitalize="none"
              style={styles.apiKeyInput}
            />

            <TextInput
              mode="outlined"
              label="Password"
              value={authPassword}
              onChangeText={setAuthPassword}
              secureTextEntry
              style={styles.apiKeyInput}
            />

            <View style={styles.apiKeyButtons}>
              <Button
                mode="contained"
                onPress={handleAuth}
                loading={isAuthLoading}
                disabled={isAuthLoading}
                style={styles.saveButton}
              >
                {authMode === 'signup' ? 'Create Account' : 'Sign In'}
              </Button>
            </View>

            <Divider style={{ marginVertical: 16 }} />

            <Button
              mode="outlined"
              onPress={handleSignInAnonymously}
              loading={isAuthLoading}
              disabled={isAuthLoading}
            >
              Continue Anonymously
            </Button>
            <Text
              variant="bodySmall"
              style={{ color: theme.colors.onSurfaceVariant, marginTop: 8, textAlign: 'center' }}
            >
              You can upgrade to a full account later
            </Text>
          </View>
        ) : (
          // Sync Controls (authenticated)
          <View style={styles.apiKeySection}>
            <View style={styles.statusRow}>
              <List.Icon icon="account-check" color={theme.colors.primary} />
              <View style={{ flex: 1, marginLeft: 8 }}>
                <Text variant="bodyMedium">
                  {user?.isAnonymous ? 'Anonymous User' : user?.email}
                </Text>
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.onSurfaceVariant }}
                >
                  Last synced: {formatLastSync(lastSyncAt)}
                </Text>
              </View>
            </View>

            <View style={[styles.apiKeyButtons, { marginTop: 16 }]}>
              <Button
                mode="contained"
                onPress={handleSync}
                loading={isSyncing}
                disabled={isSyncing}
                style={styles.saveButton}
                icon={isSyncing ? undefined : 'sync'}
              >
                {isSyncing ? 'Syncing...' : 'Sync Now'}
              </Button>
              <Button
                mode="outlined"
                onPress={handleSignOut}
                disabled={isSyncing}
                textColor={theme.colors.error}
              >
                Sign Out
              </Button>
            </View>

            {syncError && (
              <View style={[styles.statusRow, { marginTop: 12 }]}>
                <List.Icon icon="alert-circle" color={theme.colors.error} />
                <Text
                  variant="bodySmall"
                  style={{ color: theme.colors.error, flex: 1, marginLeft: 8 }}
                >
                  {syncError}
                </Text>
              </View>
            )}
          </View>
        )}
      </List.Section>

      <Divider />

      {/* Data */}
      <List.Section>
        <List.Subheader>Data & Privacy</List.Subheader>

        <List.Item
          title="Your Data"
          description="All data is stored locally on your device"
          left={(props) => <List.Icon {...props} icon="shield-check-outline" />}
        />

        <List.Item
          title="Export Data"
          description="Download all your data"
          left={(props) => <List.Icon {...props} icon="download-outline" />}
          onPress={() => setSnackbarMessage('Export feature coming soon')}
        />
      </List.Section>

      <Divider />

      {/* About */}
      <List.Section>
        <List.Subheader>About</List.Subheader>

        <List.Item
          title="MindfulMe"
          description="Version 1.0.0"
          left={(props) => <List.Icon {...props} icon="information-outline" />}
        />

        <List.Item
          title="Privacy Policy"
          left={(props) => <List.Icon {...props} icon="file-document-outline" />}
          onPress={() => setSnackbarMessage('Privacy policy coming soon')}
        />
      </List.Section>

      <View style={styles.footer}>
        <Text
          variant="bodySmall"
          style={{ color: theme.colors.onSurfaceVariant, textAlign: 'center' }}
        >
          Remember: This app is not a substitute for professional mental health care.
          If you're in crisis, please call 988.
        </Text>
      </View>

      <Snackbar
        visible={!!snackbarMessage}
        onDismiss={() => setSnackbarMessage('')}
        duration={3000}
      >
        {snackbarMessage}
      </Snackbar>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  radioGroup: {
    paddingHorizontal: 16,
  },
  radioRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  apiKeySection: {
    padding: 16,
  },
  apiKeyInput: {
    marginBottom: 12,
  },
  apiKeyButtons: {
    flexDirection: 'row',
    gap: 12,
  },
  saveButton: {
    flex: 1,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
  },
  footer: {
    padding: 24,
    paddingTop: 8,
  },
});
