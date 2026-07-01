import type { DashboardData } from "@/lib/api/types";

type WeeklyStudy = DashboardData["weeklyStudy"][number];

export default function WeeklyChart({ data }: { data: WeeklyStudy[] }) {
  const maxHours = Math.max(...data.map((d) => d.hours), 1);
  const totalHours = data.reduce((sum, d) => sum + d.hours, 0);

  return (
    <section className="px-4 mt-6">
      <div className="flex items-end justify-between mb-4">
        <div>
          <h2 className="text-sm font-bold text-[#1a1a1a]">فعالیت هفتگی</h2>
          <p className="text-[10px] text-gray-400 mt-0.5">
            مجموع {totalHours} ساعت مطالعه
          </p>
        </div>
      </div>

      <div className="rounded-2xl border border-gray-100 p-4">
        <div className="flex items-end justify-between gap-2 h-[100px]">
          {data.map((day) => {
            const height = (day.hours / maxHours) * 100;
            const isToday = day.day === "چ";

            return (
              <div key={day.day} className="flex flex-col items-center gap-1.5 flex-1">
                <div className="w-full flex items-end justify-center h-[72px]">
                  <div
                    className={`w-full max-w-[28px] rounded-lg transition-all duration-500 ${
                      isToday ? "bg-[#1a3a6e]" : "bg-[#d9e8ed]"
                    }`}
                    style={{ height: `${Math.max(height, day.hours > 0 ? 8 : 2)}%` }}
                  />
                </div>
                <span
                  className={`text-[10px] font-medium ${
                    isToday ? "text-[#1a3a6e]" : "text-gray-400"
                  }`}
                >
                  {day.day}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
