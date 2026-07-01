import type { DashboardData } from "@/lib/api/types";

type ActivityItem = DashboardData["recentActivity"][number];

const activityIcons = {
  check: (
    <div className="w-7 h-7 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
        <path d="M20 6L9 17l-5-5" />
      </svg>
    </div>
  ),
  comment: (
    <div className="w-7 h-7 rounded-full bg-blue-50 text-blue-600 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </div>
  ),
  grade: (
    <div className="w-7 h-7 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
      </svg>
    </div>
  ),
  session: (
    <div className="w-7 h-7 rounded-full bg-[#d9e8ed] text-[#1a3a6e] flex items-center justify-center">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <polygon points="5 3 19 12 5 21 5 3" />
      </svg>
    </div>
  ),
};

export default function ActivityFeed({ items }: { items: ActivityItem[] }) {
  return (
    <section className="px-4 mt-6">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">فعالیت‌های اخیر</h2>

      <div className="space-y-1">
        {items.map((item) => (
          <div
            key={item.id}
            className="flex items-center gap-3 py-2.5 rounded-xl hover:bg-gray-50/80 transition-colors"
          >
            {activityIcons[item.icon as keyof typeof activityIcons] ?? activityIcons.check}
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-[#1a1a1a] leading-relaxed">
                {item.text}
              </p>
              <p className="text-[10px] text-gray-400 mt-0.5">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
