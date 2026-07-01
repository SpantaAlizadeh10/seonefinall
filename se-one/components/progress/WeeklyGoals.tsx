import type { ProgressData } from "@/lib/api/types";

type WeeklyGoal = ProgressData["weeklyGoals"][number];

export default function WeeklyGoals({ goals }: { goals: WeeklyGoal[] }) {
  return (
    <section className="px-4 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-[#1a1a1a]">اهداف این هفته</h2>
        <span className="text-[10px] text-gray-400">
          {goals.filter((g) => g.current >= g.target).length}/{goals.length} تکمیل
        </span>
      </div>

      <div className="space-y-2.5">
        {goals.map((goal) => {
          const percent = Math.min((goal.current / goal.target) * 100, 100);
          const done = goal.current >= goal.target;

          return (
            <div
              key={goal.id}
              className={`rounded-xl border px-3.5 py-3 transition-colors ${
                done ? "border-emerald-100 bg-emerald-50/50" : "border-gray-100"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-[#1a1a1a]">{goal.label}</span>
                <span className="text-[11px] tabular-nums">
                  <span className={done ? "text-emerald-600 font-bold" : "text-[#1a3a6e] font-semibold"}>
                    {goal.current}
                  </span>
                  <span className="text-gray-400"> / {goal.target} {goal.unit}</span>
                </span>
              </div>
              <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    done ? "bg-emerald-400" : "bg-[#1a3a6e]"
                  }`}
                  style={{ width: `${percent}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
