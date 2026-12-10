// Shared application configuration and progression constants.

export const LIFE_CATEGORIES = [
  { id: 'GYM', label: 'GYM', color: '#ef4444' }, 
  { id: 'DIET', label: 'DIET', color: '#f97316' }, 
  { id: 'LOVE', label: 'LOVE', color: '#ec4899' }, 
  { id: 'STUDIES', label: 'STUDIES', color: '#6366f1' }, 
  { id: 'FINANCE', label: 'FINANCE', color: '#22c55e' }, 
  { id: 'SLEEP', label: 'SLEEP', color: '#3b82f6' }, 
  { id: 'SOCIAL', label: 'SOCIAL', color: '#f59e0b' }, 
  { id: 'MENTAL_HEALTH', label: 'MENTAL HEALTH', color: '#14b8a6' }, 
];

export const PRESET_COLORS = [
  '#ef4444', '#f97316', '#f59e0b', '#22c55e', 
  '#14b8a6', '#06b6d4', '#3b82f6', '#6366f1', 
  '#8b5cf6', '#d946ef', '#ec4899', '#f43f5e'
];

export const REFLECTION_PROMPTS = [
  "What are 3 wins you achieved today?",
  "How did you push past your comfort zone today?",
  "What is one thing you're grateful for right now?",
  "What was the most challenging technical problem you faced today?",
  "How did your environment affect your productivity today?",
  "What is one thing you learned that changed your perspective?",
  "If you could optimize one habit, what would it be?",
  "What are you most grateful for in your current 'build'?",
  "Describe a moment where you felt in 'flow' today.",
  "Which priority shifted the most during your session?",
  "What does 'perfect synchronization' look like to you tomorrow?",
  "How are you managing your mental latency today?",
  "What protocol (habit) are you currently refactoring?",
  "What was the highlight of your day?",
  "What made you smile today?",
  "What's one thing you want to do better tomorrow?",
  "How did you help someone today?",
  "What was a moment of peace you felt?",
  "What's a project you're excited about?",
  "What was the best thing you ate today?",
  "What are you looking forward to this week?",
  "What's a song that matched your mood today?",
  "What's one thing you're proud of?",
  "If you had an extra hour, how would you spend it?",
  "What was a small victory today?",
  "What is a fear you faced or acknowledged?",
  "What's a book or article that inspired you recently?",
  "How did you take care of your body today?",
  "Whom did you have a meaningful conversation with?",
  "What's a goal you want to reach by next month?",
  "What's a hobby you want to spend more time on?",
  "What's a lesson you learned the hard way?",
  "What's a quote that resonates with you right now?",
  "Describe something beautiful you saw today.",
  "How did you stay focused today?",
  "What's a travel destination you're dreaming of?",
  "What's a skill you want to master?",
  "How are you feeling about your current progress?",
  "What's a significant memory from this time last year?",
  "What's something you're letting go of?",
  "How did you express creativity today?",
  "What's a decision you're glad you made?",
  "Describe your ideal morning routine.",
  "What's a challenge you're currently navigating?",
  "What's a thing you often take for granted?",
  "How do you handle stress currently?",
  "What's a piece of advice you'd give your younger self?",
  "What are you most excited to learn next?",
  "What's a person who inspires you and why?",
  "How do you define success at this moment?"
];

export const MOTIVATIONAL_MESSAGES = [
  "PROTOCOL_OPTIMIZED. EXCELLENT WORK.",
  "NEURAL_EFFICIENCY_INCREASED.",
  "SYSTEM_COHERENCE_STABILIZED.",
  "DATA_INGESTION_SUCCESSFUL.",
  "COGNITIVE_THROUGHPUT_PEAKED.",
  "OUTSTANDING_PERFORMANCE_DETECTED.",
  "EVOLUTION_IN_PROGRESS.",
  "PHASE_COMPLETE. PROCEED TO NEXT NODE.",
  "STREAK_MAINTAINED. FIRE_EMOJI_DETACHED.",
];

export const MOODS = [
  { id: 'sad', emoji: '😢', label: 'SAD', color: 'text-blue-400' },
  { id: 'worried', emoji: '😟', label: 'WORRIED', color: 'text-purple-400' },
  { id: 'neutral', emoji: '😐', label: 'NEUTRAL', color: 'text-text-m' },
  { id: 'happy', emoji: '🙂', label: 'HAPPY', color: 'text-cyan' },
  { id: 'ecstatic', emoji: '😄', label: 'ECSTATIC', color: 'text-success' },
] as const;

export const MOOD_TAGS = ['stressed', 'anxious', 'energetic', 'calm', 'productive', 'creative', 'grateful'];

export const XP_MAP = {
  PRIORITY: { low: 25, medium: 50, high: 75, critical: 100 },
  CATEGORY: { 
    health: 1.2, 
    learning: 1.1, 
    creative: 1.15, 
    work: 1.0, 
    personal: 0.9, 
    routine: 0.7 
  },
  ESTIMATE: (mins: number) => {
    if (mins < 15) return 0.5;
    if (mins <= 30) return 1.0;
    if (mins <= 60) return 1.5;
    if (mins <= 120) return 2.0;
    return 2.5;
  },
  CHALLENGING_BONUS: 1.5,
  SPEED_RUN_BONUS: 1.2,
  JOURNAL_BASE: 25,
  JOURNAL_WORD_RATE: 50,
  JOURNAL_MOOD_BONUS: 5,
  JOURNAL_CONSISTENCY_BONUS: 3,
  JOURNAL_PROMPT_BONUS: 13,
  JOURNAL_LONG_FORM_MULT: 1.5,
  STREAK_BONUS_PER_DAY: 5,
  TIMETABLE_CHECKIN: 3,
  SCHEDULE_TASK: 3,
  TIMETABLE_ON_TIME: 5,
  ADHERENCE_80: 38,
  ADHERENCE_100: 75,
  SPEED_BONUS_MULT: 1.25,
  POMODORO_SESSION_COMPLETE: 13,
  FOCUS_CYCLE_MASTER_BONUS: 25
};

export const MULTIPLIERS = {
  easy: 0.5,
  normal: 1,
  hard: 2
};

export const DAILY_XP_CAPS = {
  total: 50,        // Changed from 2000 → 50
  tasks: 20,        // Changed from 800 → 20
  habits: 10,       // Changed from 300 → 10
  journal: 10,      // Changed from 250 → 10
  pomodoro: 5,      // Changed from 200 → 5
  bonus: 5,         // Changed from 450 → 5
};

export const NEURAL_GRADIENT = "bg-gradient-to-br from-background via-background-nested to-card";

export const UNLOCKS = [
  { level: 5, id: 'recurring_tasks', label: 'RECURRING_TASKS_DECRYPTED', description: 'Enable repeating tasks protocols.' },
  { level: 10, id: 'timetable', label: 'TEMPORAL_GRID_SYNC', description: 'Access advanced timetable scheduling.' },
  { level: 15, id: 'advanced_filters', label: 'DATA_FILTER_UPGRADE', description: 'Advanced sorting and filtering logic.' },
  { level: 20, id: 'cosmetics', label: 'VISUAL_INTERFACE_SHOP', description: 'Unlock the cosmetic interface shop.' },
  { level: 30, id: 'analytics', label: 'DEEP_ANALYTICS_DASHBOARD', description: 'Access granular productivity streams.' },
  { level: 50, id: 'insights', label: 'NEURAL_INSIGHT_ENGINE', description: 'In-depth AI-powered pattern recognition.' },
  { level: 75, id: 'premium', label: 'ELITE_PROTOCOL_ACCESS', description: 'Unlock experimental premium features.' },
  { level: 100, id: 'lifetime', label: 'LEGENDARY_CORE_UNLOCKED', description: 'Legacy status. Lifetime exclusive rewards.' },
];

export const PREMIUM_BEZIER = [0.16, 1, 0.3, 1] as any;
