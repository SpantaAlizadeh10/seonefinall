import type { DashboardData } from "@/lib/api/types";

type Stat = DashboardData["stats"][number];

const icons = {
  book: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  ),
  clock: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  ),
  star: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  ),
  fire: (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M8.5 14.5A3.5 3.5 0 0 0 12 18a3.5 3.5 0 0 0 3.5-3.5c0-2-1.5-3.5-3.5-5.5-2 2-3.5 3.5-3.5 5.5z" />
      <path d="M12 22c-4 0-7-3-7-7 0-3 2-5.5 4-7.5 1 1.5 2 2.5 3 2.5s2-1 3-2.5c2 2 4 4.5 4 7.5 0 4-3 7-7 7z" />
    </svg>
  ),
};

const trendColors = {
  up: "text-emerald-500",
  down: "text-red-400",
  neutral: "text-gray-400",
};

export default function StatGrid({ stats }: { stats: Stat[] }) {
  return (
    <section className="px-4 mt-5">
      <div className="grid grid-cols-2 gap-2.5">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-gray-100 p-3.5 hover:bg-gray-50/50 transition-colors"
          >
            <div className="flex items-center justify-between mb-2.5">
              <span className="text-[#1a3a6e]/60">
                {icons[stat.icon as keyof typeof icons] ?? icons.book}
              </span>
              {stat.trend && (
                <span
                  className={`text-[9px] font-medium ${
                    trendColors[stat.trend.direction as keyof typeof trendColors] ??
                    trendColors.neutral
                  }`}
                >
                  {stat.trend.text}
                </span>
              )}
            </div>
            <p className="text-lg font-bold text-[#1a1a1a] leading-none">
              {stat.value}
              {stat.unit && (
                <span className="text-[10px] font-normal text-gray-400 mr-1">
                  {stat.unit}
                </span>
              )}
            </p>
            <p className="text-[10px] text-gray-400 mt-1">{stat.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
