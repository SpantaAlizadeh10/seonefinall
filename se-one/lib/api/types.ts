// Types matching C# DTOs (JSON camelCase from ASP.NET Core)

export type User = {
  id: string;
  name: string;
  email: string;
  grade: string;
  avatar: string;
  streak: number;
  currentLevel: string;
};

export type AuthResponse = {
  token: string;
  user: User;
};

export type ClassItem = {
  id: string;
  title: string;
  teacher: string;
  teacherAvatar: string;
  color: string;
  progress: number;
  totalSessions: number;
  completedSessions: number;
  nextSession?: {
    date: string;
    time: string;
    topic: string;
    isToday: boolean;
  };
  status: "active" | "completed";
};

export type UpcomingSession = {
  classId: string;
  classTitle: string;
  teacher: string;
  date: string;
  time: string;
  topic: string;
  startsIn: string;
  roomLink: string;
};

export type TeacherProfile = {
  id: string;
  name: string;
  nameEn: string;
  avatar: string;
  specialty: string;
  totalSessions: number;
  rating: number;
  lastClass: string;
  status: "active" | "past";
};

export type PendingTask = {
  id: string;
  title: string;
  classTitle: string;
  dueDate: string;
  urgent: boolean;
};

export type TeacherComment = {
  teacher: string;
  teacherAvatar: string;
  classTitle: string;
  message: string;
  date: string;
  type: "praise" | "feedback" | "reminder";
};

export type Article = {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  categoryLabel: string;
  author: string;
  date: string;
  readTime: string;
  featured?: boolean;
  oxford?: boolean;
  tag?: string;
  color: string;
};

export type WordOfTheDay = {
  word: string;
  phonetic: string;
  meaning: string;
  example: string;
};

export type DashboardData = {
  user: User;
  overallProgress: {
    percent: number;
    label: string;
    sessionsDone: number;
    sessionsTotal: number;
  };
  stats: Array<{
    label: string;
    value: string;
    unit?: string;
    trend?: { direction: string; text: string };
    icon: string;
  }>;
  todayEvents: Array<{
    id: string;
    time: string;
    title: string;
    subtitle: string;
    type: string;
    color: string;
    isNow?: boolean;
  }>;
  weeklyStudy: Array<{ day: string; hours: number }>;
  recentActivity: Array<{ id: string; text: string; time: string; icon: string }>;
  skills: Array<{ name: string; progress: number; color: string }>;
};

export type ProgressData = {
  currentLevel: {
    level: string;
    label: string;
    labelFa: string;
    progressToNext: number;
    nextLevel: string;
    wordsLearned: number;
    totalHours: number;
    streak: number;
  };
  cefrLevels: Array<{ key: string; label: string; labelFa: string; status: string }>;
  skills: Array<{
    name: string;
    nameEn: string;
    progress: number;
    color: string;
    sessions: number;
    lastPractice: string;
    trend: number;
  }>;
  monthlyProgress: Array<{ month: string; hours: number; vocabulary: number }>;
  examScores: Array<{
    id: string;
    title: string;
    date: string;
    score: number;
    maxScore: number;
    type: string;
  }>;
  achievements: Array<{
    id: string;
    title: string;
    description: string;
    icon: string;
    unlocked: boolean;
    date?: string;
  }>;
  weeklyGoals: Array<{
    id: string;
    label: string;
    current: number;
    target: number;
    unit: string;
  }>;
};

export type AiMode = {
  key: string;
  label: string;
  icon: string;
};

export type QuickPrompt = {
  id: string;
  text: string;
  mode: string;
};

export type AiSession = {
  id: string;
  title: string;
  mode: string;
  preview: string;
  date: string;
};

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  time?: string;
};

export type ChatResponse = {
  message: ChatMessage;
  sessionId: string;
};

export type ApiError = {
  message: string;
  status: number;
};
