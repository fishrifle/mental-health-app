export const Colors = {
  light: {
    primary: '#6366F1',      // Indigo
    primaryLight: '#818CF8',
    primaryDark: '#4F46E5',
    secondary: '#EC4899',    // Pink
    background: '#FFFFFF',
    surface: '#F8FAFC',
    surfaceVariant: '#F1F5F9',
    text: '#1E293B',
    textSecondary: '#64748B',
    textMuted: '#94A3B8',
    border: '#E2E8F0',
    error: '#EF4444',
    success: '#22C55E',
    warning: '#F59E0B',

    // Mood colors
    mood1: '#EF4444',  // Very Bad - Red
    mood2: '#F97316',  // Bad - Orange
    mood3: '#EAB308',  // Okay - Yellow
    mood4: '#84CC16',  // Good - Lime
    mood5: '#22C55E',  // Great - Green

    // Chat
    userBubble: '#6366F1',
    aiBubble: '#F1F5F9',
    userText: '#FFFFFF',
    aiText: '#1E293B',
  },
  dark: {
    primary: '#818CF8',
    primaryLight: '#A5B4FC',
    primaryDark: '#6366F1',
    secondary: '#F472B6',
    background: '#0F172A',
    surface: '#1E293B',
    surfaceVariant: '#334155',
    text: '#F8FAFC',
    textSecondary: '#CBD5E1',
    textMuted: '#64748B',
    border: '#334155',
    error: '#F87171',
    success: '#4ADE80',
    warning: '#FBBF24',

    // Mood colors
    mood1: '#F87171',
    mood2: '#FB923C',
    mood3: '#FACC15',
    mood4: '#A3E635',
    mood5: '#4ADE80',

    // Chat
    userBubble: '#6366F1',
    aiBubble: '#334155',
    userText: '#FFFFFF',
    aiText: '#F8FAFC',
  },
};

export type ColorScheme = typeof Colors.light;
