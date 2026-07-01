"use client";

import { useState } from "react";
import {
  myClasses,
  upcomingSession,
  latestComment,
  pendingTasks,
  myTeachers,
} from "@/lib/mock-classes";
import { classesApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { ClassItem, UpcomingSession, TeacherComment, PendingTask, TeacherProfile } from "@/lib/api/types";
import NextSessionCard from "./NextSessionCard";
import TeacherCommentCard from "./TeacherCommentCard";
import PendingTasks from "./PendingTasks";
import ClassCard from "./ClassCard";
import TeachersSection from "./TeachersSection";
import { PageLoader, ApiBanner } from "@/components/ui/PageLoader";

type Filter = "all" | "active" | "completed";

const filters: { key: Filter; label: string }[] = [
  { key: "all", label: "همه" },
  { key: "active", label: "فعال" },
  { key: "completed", label: "تمام‌شده" },
];

export default function ClassesContent() {
  const [filter, setFilter] = useState<Filter>("all");

  const { data: classes, loading: l1, error, source } = useApiData<ClassItem[]>(
    () => classesApi.getAll(),
    myClasses as ClassItem[]
  );

  const { data: upcoming } = useApiData<UpcomingSession>(
    () => classesApi.getUpcoming(),
    upcomingSession as UpcomingSession
  );

  const { data: comment } = useApiData<TeacherComment>(
    () => classesApi.getLatestComment(),
    latestComment as TeacherComment
  );

  const { data: tasks } = useApiData<PendingTask[]>(
    () => classesApi.getTasks(),
    pendingTasks as PendingTask[]
  );

  const { data: teachers } = useApiData<TeacherProfile[]>(
    () => classesApi.getTeachers(),
    myTeachers as TeacherProfile[]
  );

  const filtered = classes.filter((c) => {
    if (filter === "all") return true;
    return c.status === filter;
  });

  const activeCount = classes.filter((c) => c.status === "active").length;

  if (l1) return <PageLoader />;

  return (
    <div className="pb-4">
      <div className="px-4 pt-5 pb-1">
        <h1 className="text-xl font-bold text-[#1a1a1a]">کلاس‌های من</h1>
        <p className="text-xs text-gray-400 mt-1">
          {activeCount} کلاس فعال · {classes.length} کلاس در مجموع
        </p>
      </div>

      <ApiBanner message={error} source={source} />
      {upcoming && <NextSessionCard session={upcoming} />}

      <div className="mx-4 mt-4 grid grid-cols-3 gap-2">
        {[
          { label: "جلسه این هفته", value: "۳" },
          { label: "ساعت مکالمه", value: "۴.۵" },
          { label: "سطح زبان", value: "B1" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl bg-[#f8fafb] border border-gray-100 py-3 px-2 text-center"
          >
            <p className="text-base font-bold text-[#1a3a6e]">{stat.value}</p>
            <p className="text-[10px] text-gray-400 mt-0.5 leading-tight">{stat.label}</p>
          </div>
        ))}
      </div>

      {comment && <TeacherCommentCard comment={comment} />}
      <TeachersSection teachers={teachers} />
      <PendingTasks tasks={tasks} />

      <section className="mx-4 mt-6">
        <h3 className="text-sm font-bold text-[#1a1a1a] mb-3">لیست کلاس‌ها</h3>

        <div className="flex gap-2 mb-4">
          {filters.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={() => setFilter(f.key)}
              className={`text-xs font-medium px-3.5 py-1.5 rounded-full transition-colors ${
                filter === f.key
                  ? "bg-[#1a3a6e] text-white"
                  : "bg-gray-100 text-gray-500 hover:bg-gray-200"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="space-y-3">
          {filtered.map((cls) => (
            <ClassCard key={cls.id} cls={cls} />
          ))}
        </div>
      </section>
    </div>
  );
}
