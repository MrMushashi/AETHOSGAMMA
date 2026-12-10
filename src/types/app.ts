import type { ReactNode } from 'react';

export type AppTab = 'dashboard' | 'dailyWork' | 'reflect' | 'grow' | 'aetherCoach' | 'configOs';

export interface NotepadLine {
  id: string;
  text: string;
  createdAt: string;
}

export interface Habit {
  id: string;
  userId: string;
  name: string;
  category: 'health' | 'learning' | 'creative' | 'work' | 'personal' | 'routine';
  frequency: string;
  createdAt: string;
  targetStreak: number;
  currentStreak: number;
  lastCompletedDate?: string;
  color: string;
  isArchived: boolean;
  temptationBundle?: string;
  rewardBundle?: string;
}

export interface HabitLog {
  id: string;
  userId: string;
  habitId: string;
  date: string;
  completed: boolean;
  timestamp: string;
  xpAwarded?: boolean;
  uncompletedAt?: string;
}

export interface LifeSnapshot {
  id: string;
  userId: string;
  date: string;
  values: Record<string, number>;
  balanceScore: number;
}

export interface ActivityEntry {
  id: string;
  type: 'task' | 'journal' | 'achievement' | 'level' | 'timetable';
  label: string;
  xp: number;
  timestamp: string;
  icon?: string;
}

export interface TimeBlock {
  id: string;
  userId: string;
  title: string;
  type: 'task' | 'event' | 'break' | 'routine';
  startTime: string; // ISO
  endTime: string; // ISO
  color?: string;
  notes?: string;
  taskId?: string; // Link to a task
  completed?: boolean;
  adherenceXP?: number;
}

export interface ScheduleTemplate {
  id: string;
  label: string;
  icon: string;
  blocks: {
    title: string;
    type: 'task' | 'event' | 'break' | 'routine';
    startHour: number;
    startMinute: number;
    duration: number; // in minutes
  }[];
}

export interface AppSettings {
  difficultyMultiplier: number;
  goalTargets: {
    weeklyTasks: number;
    weeklyJournals: number;
    dailyLogin: number;
  };
  ui: {
    showXpPopups: boolean;
    showAchievements: boolean;
    soundVolume: number;
    microphoneSensitivity: number;
    animations: 'full' | 'reduced' | 'none';
  };
  display: {
    theme: string;
    language: string;
    timeFormat: '12h' | '24h';
  };
  notifications: {
    taskReminders: boolean;
    achievementNotifs: boolean;
    streakReminders: boolean;
  };
  aiRoutine?: string[];
  onboardingComplete?: boolean;
  lifeSyncCategories?: any[];
  includeAIInDailyCheckin?: boolean;
  lastAICheckinDate?: string;
  coreValues?: string[];
}

export interface WeeklyReview {
  id: string;
  userId: string;
  wentWell: string;
  didntGo: string;
  avoided: string;
  valueAlignment: string;
  nextWeekFocus: string;
  week: string;
  createdAt: string;
}

export interface UserStats {
  userId: string;
  level: number;
  experience: number;
  unlockedFeatures: string[];
  totalTasksCompleted: number;
  currentStreak: number;
  lastActiveDate: string;
  difficultyLevel: 'easy' | 'normal' | 'hard';
  unlockedAchievements: string[];
  unlockedItems: string[];
  activityLog?: ActivityEntry[];
  totalWordsWritten?: number;
  dailyWordsWritten?: { count: number; date: string };
  peakSyncTime?: string;
  streakHistory?: string[];
  journalStreak?: number;
  lastJournalDate?: string;
  reflectionPromptsAnswered?: number;
  adherenceHistory?: Record<string, number>;
  scheduleMasteryLevel?: number;
  scheduledTasksCount?: number;
  punctualStreak?: number;
  pomodoroSessions?: number;
  pomodoroToday?: number;
  streakShields?: number;
  dailyChallenge?: {
    id: string;
    progress: number;
    goal: number;
    completed: boolean;
    lastGenerated: string;
  };
  dailyBriefing?: {
    content: string;
    lastGenerated: string;
  };
  lifeSync?: {
    current: Record<string, number>;
    lastSaved?: string;
    syncMode?: 'manual' | 'ai';
  };
  lifeSyncCategories?: any[];
}

export interface DailyChallengeTemplate {
  id: string;
  label: string;
  goal: number;
  xpReward: number;
  type: 'tasks' | 'words' | 'timetable' | 'streak' | 'perfect_day';
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  xpReward: number;
  icon: ReactNode;
  category: 'milestone' | 'streak' | 'skill' | 'hidden';
  rarity: 'common' | 'uncommon' | 'rare' | 'legendary';
  requiredValue?: number;
}

export interface XPNotification {
  id: number | string;
  amount: number;
  source: string;
}

export interface SubTask {
  id: string;
  title: string;
  completed: boolean;
  duration?: number;
}

export interface Task {
  id: string;
  userId: string;
  title: string;
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'pending' | 'completed' | 'expired';
  createdAt: string;
  category: 'health' | 'learning' | 'creative' | 'work' | 'personal' | 'routine';
  estimate: number; // in minutes
  difficulty: 'easy' | 'medium' | 'hard'; // backward compatibility or secondary factor
  customXP?: number;
  isChallenging?: boolean;
  isSpeedRun?: boolean;
  isBoss?: boolean; // IDEA 2
  subTasks?: SubTask[];
  scheduledStart?: string; // ISO
  scheduledEnd?: string; // ISO
  completedAt?: string; // ISO
  adherenceStatus?: 'ontime' | 'late' | 'partial' | 'missed';
  habitId?: string;
  xpAwarded?: boolean;
  expiresAt?: string;
  isExpired?: boolean;
  warnedAt?: string;
}

export interface CognitiveSignature {
  emotionalState: string;
  keyTheme: string;
  alignmentScore: number;
  insight: string;
}

export interface JournalEntry {
  id: string;
  userId: string;
  content: string; // HTML from TipTap
  mood: 'sad' | 'worried' | 'neutral' | 'happy' | 'ecstatic';
  energyLevel?: 'drained' | 'low' | 'neutral' | 'high' | 'peak';
  tags?: string[];
  createdAt: string;
  wordCount: number;
  promptId?: string;
  isReflection?: boolean;
  promptUsed?: string;
  cognitiveSignature?: CognitiveSignature;
}

export interface TerminalLog {
  id: string;
  msg: string;
  type: 'info' | 'warn' | 'error' | 'success';
  time: string;
}

export interface HabitHeatmapProps {
  heatmapData: any[];
}
