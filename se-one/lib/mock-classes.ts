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

export type TeacherComment = {
  teacher: string;
  teacherAvatar: string;
  classTitle: string;
  message: string;
  date: string;
  type: "praise" | "feedback" | "reminder";
};

export type PendingTask = {
  id: string;
  title: string;
  classTitle: string;
  dueDate: string;
  urgent: boolean;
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

export const upcomingSession: UpcomingSession = {
  classId: "conversation-b1",
  classTitle: "مکالمه انگلیسی — سطح B1",
  teacher: "Ms. Sarah Johnson",
  date: "امروز",
  time: "۱۶:۳۰",
  topic: "جلسه ۱۲ — Daily Routines & Small Talk",
  startsIn: "۲ ساعت دیگر",
  roomLink: "#",
};

export const latestComment: TeacherComment = {
  teacher: "Ms. Sarah Johnson",
  teacherAvatar: "S",
  classTitle: "مکالمه انگلیسی — سطح B1",
  message:
    "Great job on today's speaking practice! Your fluency has improved a lot. Try to use more linking words like 'however' and 'although' in your sentences. See you next session!",
  date: "دیروز، ۱۸:۴۵",
  type: "feedback",
};

export const pendingTasks: PendingTask[] = [
  {
    id: "1",
    title: "ضبط ویدیو ۲ دقیقه‌ای — معرفی خودت",
    classTitle: "مکالمه انگلیسی — سطح B1",
    dueDate: "فردا",
    urgent: true,
  },
  {
    id: "2",
    title: "تمرین Writing Task 1 — نمودار",
    classTitle: "آیلتس — مهارت نوشتاری",
    dueDate: "۳ روز دیگر",
    urgent: false,
  },
];

export const myClasses: ClassItem[] = [
  {
    id: "conversation-b1",
    title: "مکالمه انگلیسی — سطح B1",
    teacher: "Ms. Sarah Johnson",
    teacherAvatar: "S",
    color: "#1a3a6e",
    progress: 68,
    totalSessions: 24,
    completedSessions: 16,
    nextSession: {
      date: "امروز",
      time: "۱۶:۳۰",
      topic: "Daily Routines & Small Talk",
      isToday: true,
    },
    status: "active",
  },
  {
    id: "ielts-writing",
    title: "آیلتس — مهارت نوشتاری",
    teacher: "Mr. David Chen",
    teacherAvatar: "D",
    color: "#006d5b",
    progress: 45,
    totalSessions: 20,
    completedSessions: 9,
    nextSession: {
      date: "شنبه",
      time: "۱۰:۰۰",
      topic: "Task 2 — Opinion Essays",
      isToday: false,
    },
    status: "active",
  },
  {
    id: "grammar-intermediate",
    title: "گرامر — سطح متوسط",
    teacher: "Ms. Emily Parker",
    teacherAvatar: "E",
    color: "#769382",
    progress: 82,
    totalSessions: 18,
    completedSessions: 15,
    nextSession: {
      date: "یکشنبه",
      time: "۱۴:۰۰",
      topic: "Present Perfect vs Past Simple",
      isToday: false,
    },
    status: "active",
  },
  {
    id: "business-english",
    title: "انگلیسی تجاری",
    teacher: "Mr. James Wilson",
    teacherAvatar: "J",
    color: "#e9c46a",
    progress: 100,
    totalSessions: 12,
    completedSessions: 12,
    status: "completed",
  },
];

export const myTeachers: TeacherProfile[] = [
  {
    id: "sarah",
    name: "سارا جانسون",
    nameEn: "Ms. Sarah Johnson",
    avatar: "S",
    specialty: "مکالمه و تلفظ",
    totalSessions: 16,
    rating: 4.9,
    lastClass: "دیروز",
    status: "active",
  },
  {
    id: "david",
    name: "دیوید چن",
    nameEn: "Mr. David Chen",
    avatar: "D",
    specialty: "آیلتس و آکادمیک",
    totalSessions: 9,
    rating: 4.8,
    lastClass: "۳ روز پیش",
    status: "active",
  },
  {
    id: "emily",
    name: "امیلی پارکر",
    nameEn: "Ms. Emily Parker",
    avatar: "E",
    specialty: "گرامر و نوشتار",
    totalSessions: 15,
    rating: 4.7,
    lastClass: "۵ روز پیش",
    status: "active",
  },
  {
    id: "james",
    name: "جیمز ویلسون",
    nameEn: "Mr. James Wilson",
    avatar: "J",
    specialty: "انگلیسی تجاری",
    totalSessions: 12,
    rating: 4.9,
    lastClass: "۲ هفته پیش",
    status: "past",
  },
];
