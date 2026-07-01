import type { ClassItem } from "@/lib/mock-classes";

function ProgressBar({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
      <div
        className="h-full rounded-full transition-all duration-500"
        style={{ width: `${value}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function ClassCard({ cls }: { cls: ClassItem }) {
  const isCompleted = cls.status === "completed";

  return (
    <article className="rounded-2xl border border-gray-100 p-4 hover:shadow-sm transition-shadow">
      <div className="flex items-start gap-3">
        <div
          className="w-1 h-12 rounded-full shrink-0 mt-0.5"
          style={{ backgroundColor: cls.color }}
        />

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 className="text-sm font-bold text-[#1a1a1a]">{cls.title}</h4>
            {isCompleted ? (
              <span className="text-[10px] font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full shrink-0">
                تمام‌شده
              </span>
            ) : (
              <span className="text-[10px] font-medium text-[#1a3a6e] bg-[#d9e8ed] px-2 py-0.5 rounded-full shrink-0">
                {cls.progress}%
              </span>
            )}
          </div>

          <p className="text-[11px] text-gray-400 mb-3">
            {cls.teacher} · {cls.completedSessions}/{cls.totalSessions} جلسه
          </p>

          <ProgressBar value={cls.progress} color={cls.color} />

          {cls.nextSession && !isCompleted && (
            <div className="flex items-center gap-1.5 mt-3 text-[11px]">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke={cls.nextSession.isToday ? "#e9c46a" : "#9ca3af"} strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 6v6l4 2" />
              </svg>
              <span className={cls.nextSession.isToday ? "text-[#1a3a6e] font-medium" : "text-gray-500"}>
                {cls.nextSession.isToday ? "امروز" : cls.nextSession.date} · {cls.nextSession.time}
                <span className="text-gray-400 font-normal"> — {cls.nextSession.topic}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
