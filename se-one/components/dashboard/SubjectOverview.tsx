import type { DashboardData } from "@/lib/api/types";

type SkillSummary = DashboardData["skills"][number];

export default function SubjectOverview({
  subjects,
}: {
  subjects: SkillSummary[];
}) {
  return (
    <section className="px-4 mt-6">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">مهارت‌های زبانی</h2>

      <div className="space-y-3">
        {subjects.map((subject) => (
          <div key={subject.name} className="flex items-center gap-3">
            <span className="text-xs font-medium text-gray-500 w-12 shrink-0">
              {subject.name}
            </span>
            <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${subject.progress}%`,
                  backgroundColor: subject.color,
                }}
              />
            </div>
            <span className="text-[11px] font-semibold text-[#1a1a1a] w-8 text-left tabular-nums">
              {subject.progress}%
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
