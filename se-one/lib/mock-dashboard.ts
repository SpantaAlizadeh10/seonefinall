export type DashboardUser = {
  name: string;
  grade: string;
  streak: number;
  avatar: string;
};

export type DashboardStat = {
  label: string;
  value: string;
  unit?: string;
  trend?: { direction: "up" | "down" | "neutral"; text: string };
  icon: "book" | "clock" | "star" | "fire";
};

export type TodayEvent = {
  id: string;
  time: string;
  title: string;
  subtitle: string;
  type: "class" | "deadline" | "exam";
  color: string;
  isNow?: boolean;
};

export type WeeklyStudy = {
  day: string;
  hours: number;
};

export type ActivityItem = {
  id: string;
  text: string;
  time: string;
  icon: "check" | "comment" | "grade" | "session";
};

export type SubjectProgress = {
  name: string;
  progress: number;
  color: string;
};

export const dashboardUser: DashboardUser = {
  name: "سپنتا",
  grade: "سطح B1 — Intermediate",
  streak: 12,
  avatar: "س",
};

export const overallProgress = {
  percent: 64,
  label: "پیشرفت این ترم",
  sessionsDone: 40,
  sessionsTotal: 62,
};

export const dashboardStats: DashboardStat[] = [
  {
    label: "کلاس فعال",
    value: "۳",
    trend: { direction: "neutral", text: "بدون تغییر" },
    icon: "book",
  },
  {
    label: "ساعت تمرین",
    value: "۸.۵",
    unit: "ساعت",
    trend: { direction: "up", text: "+۲ نسبت به هفته قبل" },
    icon: "clock",
  },
  {
    label: "واژگان جدید",
    value: "۱۲۰",
    unit: "کلمه",
    trend: { direction: "up", text: "+۱۸ این هفته" },
    icon: "star",
  },
  {
    label: "روز متوالی",
    value: "۱۲",
    unit: "روز",
    trend: { direction: "up", text: "رکورد شخصی!" },
    icon: "fire",
  },
];

export const todayEvents: TodayEvent[] = [
  {
    id: "1",
    time: "۱۶:۳۰",
    title: "مکالمه انگلیسی — B1",
    subtitle: "Daily Routines & Small Talk",
    type: "class",
    color: "#1a3a6e",
    isNow: false,
  },
  {
    id: "2",
    time: "۲۰:۰۰",
    title: "مهلت تکلیف",
    subtitle: "ضبط ویدیو معرفی — مکالمه",
    type: "deadline",
    color: "#e9c46a",
  },
  {
    id: "3",
    time: "فردا ۱۰:۰۰",
    title: "آزمون مکالمه",
    subtitle: "IELTS Speaking Mock — Part 1 & 2",
    type: "exam",
    color: "#006d5b",
  },
];

export const weeklyStudy: WeeklyStudy[] = [
  { day: "ش", hours: 1.5 },
  { day: "ی", hours: 2 },
  { day: "د", hours: 0.5 },
  { day: "س", hours: 3 },
  { day: "چ", hours: 1 },
  { day: "پ", hours: 2.5 },
  { day: "ج", hours: 0 },
];

export const recentActivity: ActivityItem[] = [
  {
    id: "1",
    text: "تکلیف Speaking — ویدیو معرفی تحویل داده شد",
    time: "۲ ساعت پیش",
    icon: "check",
  },
  {
    id: "2",
    text: "Ms. Sarah بازخورد جدید گذاشت",
    time: "دیروز",
    icon: "comment",
  },
  {
    id: "3",
    text: "نمره آزمون گرامر: ۱۸ از ۲۰",
    time: "۲ روز پیش",
    icon: "grade",
  },
  {
    id: "4",
    text: "جلسه IELTS Writing به پایان رسید",
    time: "۳ روز پیش",
    icon: "session",
  },
];

export const subjectProgress: SubjectProgress[] = [
  { name: "مکالمه", progress: 72, color: "#1a3a6e" },
  { name: "گرامر", progress: 65, color: "#006d5b" },
  { name: "شنیداری", progress: 58, color: "#769382" },
  { name: "نوشتار", progress: 50, color: "#e9c46a" },
];

export const quickActions = [
  { label: "کلاس‌ها", href: "/classes", color: "#1a3a6e" },
  { label: "تکالیف", href: "/classes", color: "#006d5b" },
  { label: "هوش مصنوعی", href: "/ai", color: "#769382" },
  { label: "پیشرفت", href: "/progress", color: "#e9c46a" },
];
