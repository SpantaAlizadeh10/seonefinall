export type CEFRLevel = {
  key: string;
  label: string;
  labelFa: string;
  status: "completed" | "current" | "locked";
};

export type SkillDetail = {
  name: string;
  nameEn: string;
  progress: number;
  color: string;
  sessions: number;
  lastPractice: string;
  trend: number;
};

export type MonthlyData = {
  month: string;
  hours: number;
  vocabulary: number;
};

export type ExamScore = {
  id: string;
  title: string;
  date: string;
  score: number;
  maxScore: number;
  type: "speaking" | "writing" | "grammar" | "listening";
};

export type Achievement = {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  date?: string;
};

export type WeeklyGoal = {
  id: string;
  label: string;
  current: number;
  target: number;
  unit: string;
};

export const currentLevel = {
  level: "B1",
  label: "Intermediate",
  labelFa: "متوسط",
  progressToNext: 64,
  nextLevel: "B2",
  wordsLearned: 1240,
  totalHours: 86,
  streak: 12,
};

export const cefrLevels: CEFRLevel[] = [
  { key: "A1", label: "Beginner", labelFa: "مبتدی", status: "completed" },
  { key: "A2", label: "Elementary", labelFa: "پایه", status: "completed" },
  { key: "B1", label: "Intermediate", labelFa: "متوسط", status: "current" },
  { key: "B2", label: "Upper-Int.", labelFa: "بالای متوسط", status: "locked" },
  { key: "C1", label: "Advanced", labelFa: "پیشرفته", status: "locked" },
];

export const skills: SkillDetail[] = [
  {
    name: "مکالمه",
    nameEn: "Speaking",
    progress: 72,
    color: "#1a3a6e",
    sessions: 16,
    lastPractice: "دیروز",
    trend: 8,
  },
  {
    name: "گرامر",
    nameEn: "Grammar",
    progress: 65,
    color: "#006d5b",
    sessions: 15,
    lastPractice: "۳ روز پیش",
    trend: 5,
  },
  {
    name: "شنیداری",
    nameEn: "Listening",
    progress: 58,
    color: "#769382",
    sessions: 10,
    lastPractice: "۵ روز پیش",
    trend: 3,
  },
  {
    name: "نوشتار",
    nameEn: "Writing",
    progress: 50,
    color: "#e9c46a",
    sessions: 9,
    lastPractice: "۲ روز پیش",
    trend: 12,
  },
  {
    name: "واژگان",
    nameEn: "Vocabulary",
    progress: 78,
    color: "#3B82F6",
    sessions: 20,
    lastPractice: "امروز",
    trend: 15,
  },
  {
    name: "تلفظ",
    nameEn: "Pronunciation",
    progress: 55,
    color: "#8B5CF6",
    sessions: 8,
    lastPractice: "۴ روز پیش",
    trend: 2,
  },
];

export const monthlyProgress: MonthlyData[] = [
  { month: "دی", hours: 12, vocabulary: 80 },
  { month: "بهمن", hours: 18, vocabulary: 120 },
  { month: "اسفند", hours: 15, vocabulary: 95 },
  { month: "فروردین", hours: 22, vocabulary: 150 },
  { month: "اردیبهشت", hours: 19, vocabulary: 130 },
  { month: "خرداد", hours: 25, vocabulary: 180 },
];

export const examScores: ExamScore[] = [
  {
    id: "1",
    title: "IELTS Speaking Mock",
    date: "۱۰ خرداد",
    score: 6.5,
    maxScore: 9,
    type: "speaking",
  },
  {
    id: "2",
    title: "Grammar Quiz — Unit 5",
    date: "۵ خرداد",
    score: 18,
    maxScore: 20,
    type: "grammar",
  },
  {
    id: "3",
    title: "Writing Task 2",
    date: "۲۸ اردیبهشت",
    score: 6,
    maxScore: 9,
    type: "writing",
  },
  {
    id: "4",
    title: "Listening Practice",
    date: "۲۰ اردیبهشت",
    score: 7,
    maxScore: 9,
    type: "listening",
  },
];

export const achievements: Achievement[] = [
  {
    id: "1",
    title: "۱۰ روز متوالی",
    description: "۱۰ روز پشت سر هم تمرین کردی",
    icon: "🔥",
    unlocked: true,
    date: "۵ خرداد",
  },
  {
    id: "2",
    title: "واژه‌ساز",
    description: "۱۰۰۰ واژه یاد گرفتی",
    icon: "📚",
    unlocked: true,
    date: "۲۰ اردیبهشت",
  },
  {
    id: "3",
    title: "مکالمه‌گر",
    description: "۵۰ جلسه مکالمه",
    icon: "💬",
    unlocked: true,
    date: "۱۵ اردیبهشت",
  },
  {
    id: "4",
    title: "نویسنده",
    description: "۱۰ انشا نوشتی",
    icon: "✍️",
    unlocked: false,
  },
  {
    id: "5",
    title: "ستاره آیلتس",
    description: "نمره ۷+ در آزمون مock",
    icon: "⭐",
    unlocked: false,
  },
  {
    id: "6",
    title: "صد ساعت",
    description: "۱۰۰ ساعت تمرین",
    icon: "🏆",
    unlocked: false,
  },
];

export const weeklyGoals: WeeklyGoal[] = [
  { id: "1", label: "ساعت تمرین", current: 6.5, target: 10, unit: "ساعت" },
  { id: "2", label: "واژه جدید", current: 18, target: 25, unit: "کلمه" },
  { id: "3", label: "جلسه مکالمه", current: 2, target: 3, unit: "جلسه" },
  { id: "4", label: "تکلیف", current: 1, target: 2, unit: "مورد" },
];
