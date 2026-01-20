import { useEffect, useState } from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { PaperProvider, MD3DarkTheme, MD3LightTheme } from 'react-native-paper';
import { useColorScheme } from 'react-native';
import * as SplashScreen from 'expo-splash-screen';
import { initDatabase } from '@/services/database';
import { useSettingsStore } from '@/stores/settingsStore';
import { useMoodStore } from '@/stores/moodStore';
import { useJournalStore } from '@/stores/journalStore';
import { useChatStore } from '@/stores/chatStore';
import { Colors } from '@/constants/colors';

// Prevent splash screen from auto-hiding
SplashScreen.preventAutoHideAsync();

const lightTheme = {
  ...MD3LightTheme,
  colors: {
    ...MD3LightTheme.colors,
    primary: Colors.light.primary,
    secondary: Colors.light.secondary,
    background: Colors.light.background,
    surface: Colors.light.surface,
    error: Colors.light.error,
  },
};

const darkTheme = {
  ...MD3DarkTheme,
  colors: {
    ...MD3DarkTheme.colors,
    primary: Colors.dark.primary,
    secondary: Colors.dark.secondary,
    background: Colors.dark.background,
    surface: Colors.dark.surface,
    error: Colors.dark.error,
  },
};

export default function RootLayout() {
  const [isReady, setIsReady] = useState(false);
  const systemColorScheme = useColorScheme();
  const { settings, loadSettings } = useSettingsStore();
  const loadMoods = useMoodStore((s) => s.loadMoods);
  const loadEntries = useJournalStore((s) => s.loadEntries);
  const loadConversations = useChatStore((s) => s.loadConversations);

  useEffect(() => {
    async function prepare() {
      try {
        // Initialize database
        await initDatabase();

        // Load all data
        await Promise.all([
          loadSettings(),
          loadMoods(),
          loadEntries(),
          loadConversations(),
        ]);
      } catch (e) {
        console.warn('Error during initialization:', e);
      } finally {
        setIsReady(true);
        await SplashScreen.hideAsync();
      }
    }

    prepare();
  }, []);

  if (!isReady) {
    return null;
  }

  // Determine theme
  const colorScheme =
    settings.theme === 'system' ? systemColorScheme : settings.theme;
  const theme = colorScheme === 'dark' ? darkTheme : lightTheme;

  return (
    <PaperProvider theme={theme}>
      <StatusBar style={colorScheme === 'dark' ? 'light' : 'dark'} />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="(tabs)" />
        <Stack.Screen
          name="settings"
          options={{
            headerShown: true,
            title: 'Settings',
            presentation: 'modal',
          }}
        />
        <Stack.Screen
          name="entry/[id]"
          options={{
            headerShown: true,
            title: 'Journal Entry',
          }}
        />
      </Stack>
    </PaperProvider>
  );
}
