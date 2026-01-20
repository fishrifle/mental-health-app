-- MindfulMe Supabase Database Schema
-- Run this SQL in your Supabase project's SQL Editor to set up the required tables

-- Enable Row Level Security (RLS) for all tables
-- This ensures users can only access their own data

-- ============================================
-- MOODS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS moods (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  level INTEGER NOT NULL CHECK (level >= 1 AND level <= 5),
  note TEXT,
  tags JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- RLS Policies for moods
ALTER TABLE moods ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own moods"
  ON moods FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own moods"
  ON moods FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own moods"
  ON moods FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own moods"
  ON moods FOR DELETE
  USING (auth.uid() = user_id);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_moods_user_created ON moods(user_id, created_at DESC);

-- ============================================
-- JOURNAL ENTRIES TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS journal_entries (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT,
  body TEXT NOT NULL,
  mood_id UUID REFERENCES moods(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- RLS Policies for journal_entries
ALTER TABLE journal_entries ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own journal entries"
  ON journal_entries FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own journal entries"
  ON journal_entries FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update their own journal entries"
  ON journal_entries FOR UPDATE
  USING (auth.uid() = user_id);

CREATE POLICY "Users can delete their own journal entries"
  ON journal_entries FOR DELETE
  USING (auth.uid() = user_id);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_journal_user_created ON journal_entries(user_id, created_at DESC);

-- ============================================
-- BREATHING SESSIONS TABLE
-- ============================================
CREATE TABLE IF NOT EXISTS breathing_sessions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  exercise_type TEXT NOT NULL,
  duration_seconds INTEGER NOT NULL,
  completed_at TIMESTAMPTZ DEFAULT NOW() NOT NULL
);

-- RLS Policies for breathing_sessions
ALTER TABLE breathing_sessions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can view their own breathing sessions"
  ON breathing_sessions FOR SELECT
  USING (auth.uid() = user_id);

CREATE POLICY "Users can insert their own breathing sessions"
  ON breathing_sessions FOR INSERT
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can delete their own breathing sessions"
  ON breathing_sessions FOR DELETE
  USING (auth.uid() = user_id);

-- Index for faster queries
CREATE INDEX IF NOT EXISTS idx_breathing_user_completed ON breathing_sessions(user_id, completed_at DESC);

-- ============================================
-- UPDATED_AT TRIGGER FUNCTION
-- ============================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Apply trigger to moods table
CREATE TRIGGER update_moods_updated_at
  BEFORE UPDATE ON moods
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- Apply trigger to journal_entries table
CREATE TRIGGER update_journal_entries_updated_at
  BEFORE UPDATE ON journal_entries
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- OPTIONAL: Enable Realtime for tables
-- ============================================
-- Uncomment these lines if you want real-time sync capabilities
-- ALTER PUBLICATION supabase_realtime ADD TABLE moods;
-- ALTER PUBLICATION supabase_realtime ADD TABLE journal_entries;
-- ALTER PUBLICATION supabase_realtime ADD TABLE breathing_sessions;

-- ============================================
-- USAGE NOTES
-- ============================================
-- 1. Go to your Supabase project dashboard
-- 2. Navigate to SQL Editor
-- 3. Paste this entire script and run it
-- 4. Go to Authentication > Settings and enable:
--    - Email auth (for email/password sign up)
--    - Anonymous sign-ins (for anonymous users)
-- 5. Copy your project URL and anon key from Project Settings > API
-- 6. Enter these in the MindfulMe app settings
