import type { DashboardData } from "@/lib/api/types";

type TodayEvent = DashboardData["todayEvents"][number];

const typeLabels: Record<string, string> = {
  class: "کلاس",
  deadline: "مهلت",
  exam: "آزمون",
};

export default function TodayAgenda({ events }: { events: TodayEvent[] }) {
  return (
    <section className="px-4 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-[#1a1a1a]">برنامه امروز</h2>
        <span className="text-[10px] text-gray-400">{events.length} رویداد</span>
      </div>

      <div className="relative">
        <div className="absolute right-[15px] top-3 bottom-3 w-px bg-gray-100" />

        <div className="space-y-0">
          {events.map((event, i) => (
            <div key={event.id} className="flex gap-3 relative">
              <div className="flex flex-col items-center shrink-0 w-[30px]">
                <div
                  className="w-[9px] h-[9px] rounded-full border-2 border-white z-10 mt-1.5"
                  style={{ backgroundColor: event.color }}
                />
                {i < events.length - 1 && <div className="flex-1" />}
              </div>

              <div
                className={`flex-1 pb-4 ${
                  event.isNow ? "bg-[#d9e8ed]/40 -mx-2 px-2 py-1 rounded-xl" : ""
                }`}
              >
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-[11px] font-semibold text-[#1a3a6e] tabular-nums">
                    {event.time}
                  </span>
                  <span
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${event.color}15`,
                      color: event.color,
                    }}
                  >
                    {typeLabels[event.type]}
                  </span>
                </div>
                <p className="text-sm font-medium text-[#1a1a1a]">{event.title}</p>
                <p className="text-[11px] text-gray-400 mt-0.5">{event.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
