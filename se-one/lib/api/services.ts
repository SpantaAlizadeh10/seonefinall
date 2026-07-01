import { apiFetch } from "./client";
import type {
  AuthResponse,
  Article,
  WordOfTheDay,
  ClassItem,
  UpcomingSession,
  TeacherProfile,
  PendingTask,
  TeacherComment,
  DashboardData,
  ProgressData,
  AiMode,
  QuickPrompt,
  AiSession,
  ChatResponse,
} from "./types";

// ── Auth ──
export const authApi = {
  login: (identifier: string, password: string) =>
    apiFetch<AuthResponse>("/api/auth/login", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ identifier, password }),
    }),

  requestOtp: (identifier: string) =>
    apiFetch<{ message: string }>("/api/auth/request-otp", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ identifier }),
    }),

  verifyOtp: (identifier: string, code: string) =>
    apiFetch<AuthResponse>("/api/auth/verify-otp", {
      method: "POST",
      auth: false,
      body: JSON.stringify({ identifier, code }),
    }),
};

// ── Catalog (public) ──
export const catalogApi = {
  getArticles: (category?: string) =>
    apiFetch<Article[]>(
      `/api/catalog/articles${category && category !== "all" ? `?category=${category}` : ""}`,
      { auth: false }
    ),

  getFeatured: () =>
    apiFetch<Article>("/api/catalog/articles/featured", { auth: false }),

  getOxfordNews: () =>
    apiFetch<Article[]>("/api/catalog/oxford", { auth: false }),

  getWordOfTheDay: () =>
    apiFetch<WordOfTheDay>("/api/catalog/word-of-the-day", { auth: false }),
};

// ── Classes ──
export const classesApi = {
  getAll: () => apiFetch<ClassItem[]>("/api/classes"),
  getUpcoming: () => apiFetch<UpcomingSession>("/api/classes/upcoming"),
  getTasks: () => apiFetch<PendingTask[]>("/api/classes/tasks"),
  getLatestComment: () =>
    apiFetch<TeacherComment>("/api/classes/comments/latest"),
  getTeachers: () => apiFetch<TeacherProfile[]>("/api/teachers"),
};

// ── Dashboard ──
export const dashboardApi = {
  get: () => apiFetch<DashboardData>("/api/dashboard"),
};

// ── Progress ──
export const progressApi = {
  get: () => apiFetch<ProgressData>("/api/progress"),
};

// ── AI ──
export const aiApi = {
  getModes: () => apiFetch<AiMode[]>("/api/ai/modes"),
  getPrompts: (mode?: string) =>
    apiFetch<QuickPrompt[]>(
      `/api/ai/prompts${mode ? `?mode=${mode}` : ""}`
    ),
  getSessions: () => apiFetch<AiSession[]>("/api/ai/sessions"),
  chat: (message: string, mode: string, sessionId?: string) =>
    apiFetch<ChatResponse>("/api/ai/chat", {
      method: "POST",
      body: JSON.stringify({ message, mode, sessionId }),
    }),
};
