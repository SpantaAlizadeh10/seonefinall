"use client";

import {
  currentLevel,
  cefrLevels,
  skills,
  monthlyProgress,
  examScores,
  achievements,
  weeklyGoals,
} from "@/lib/mock-progress";
import { progressApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { ProgressData } from "@/lib/api/types";
import LevelPath from "./LevelPath";
import LevelHero from "./LevelHero";
import SkillCards from "./SkillCards";
import MonthlyChart from "./MonthlyChart";
import ExamHistory from "./ExamHistory";
import Achievements from "./Achievements";
import WeeklyGoals from "./WeeklyGoals";
import { PageLoader, ApiBanner } from "@/components/ui/PageLoader";

const mockProgress: ProgressData = {
  currentLevel,
  cefrLevels,
  skills,
  monthlyProgress,
  examScores,
  achievements,
  weeklyGoals,
};

export default function ProgressContent() {
  const { data, loading, error, source } = useApiData<ProgressData>(
    () => progressApi.get(),
    mockProgress
  );

  if (loading) return <PageLoader />;

  return (
    <div className="pb-5">
      <header className="px-4 pt-5 pb-2">
        <h1 className="text-xl font-bold text-[#1a1a1a]">پیشرفت من</h1>
        <p className="text-xs text-gray-400 mt-1">
          سطح فعلی: {data.currentLevel.level} — {data.currentLevel.labelFa}
        </p>
      </header>

      <ApiBanner message={error} source={source} />

      <div className="px-4 mt-2">
        <LevelHero level={data.currentLevel} />
      </div>

      <LevelPath levels={data.cefrLevels} />
      <WeeklyGoals goals={data.weeklyGoals} />
      <SkillCards skills={data.skills} />
      <MonthlyChart data={data.monthlyProgress} />
      <ExamHistory scores={data.examScores} />
      <Achievements items={data.achievements} />
    </div>
  );
}
