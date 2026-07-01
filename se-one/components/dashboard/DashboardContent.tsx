"use client";

import {
  dashboardUser,
  overallProgress,
  dashboardStats,
  todayEvents,
  weeklyStudy,
  recentActivity,
  subjectProgress,
  quickActions,
} from "@/lib/mock-dashboard";
import { dashboardApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { DashboardData, User } from "@/lib/api/types";
import GreetingHeader from "./GreetingHeader";
import ProgressRing from "./ProgressRing";
import StatGrid from "./StatGrid";
import TodayAgenda from "./TodayAgenda";
import QuickActions from "./QuickActions";
import WeeklyChart from "./WeeklyChart";
import SubjectOverview from "./SubjectOverview";
import ActivityFeed from "./ActivityFeed";
import { PageLoader, ApiBanner } from "@/components/ui/PageLoader";

const mockDashboard: DashboardData = {
  user: {
    id: "mock",
    name: dashboardUser.name,
    email: "sepanta@seone.academy",
    grade: dashboardUser.grade,
    avatar: dashboardUser.avatar,
    streak: dashboardUser.streak,
    currentLevel: "B1",
  },
  overallProgress,
  stats: dashboardStats,
  todayEvents,
  weeklyStudy,
  recentActivity,
  skills: subjectProgress,
};

export default function DashboardContent() {
  const { data, loading, error, source } = useApiData<DashboardData>(
    () => dashboardApi.get(),
    mockDashboard
  );

  if (loading) return <PageLoader />;

  const greetingUser: Pick<User, "name" | "grade" | "streak" | "avatar"> = {
    name: data.user.name,
    grade: data.user.grade,
    streak: data.user.streak,
    avatar: data.user.avatar,
  };

  return (
    <div className="pb-5">
      <GreetingHeader user={greetingUser} />
      <ApiBanner message={error} source={source} />

      <div className="px-4 mt-2">
        <ProgressRing data={data.overallProgress} />
      </div>

      <StatGrid stats={data.stats} />
      <QuickActions actions={quickActions} />
      <TodayAgenda events={data.todayEvents} />
      <WeeklyChart data={data.weeklyStudy} />
      <SubjectOverview subjects={data.skills} />
      <ActivityFeed items={data.recentActivity} />
    </div>
  );
}
