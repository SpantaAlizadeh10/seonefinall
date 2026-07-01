import type { ProgressData } from "@/lib/api/types";

type MonthlyData = ProgressData["monthlyProgress"][number];

export default function MonthlyChart({ data }: { data: MonthlyData[] }) {
  const maxHours = Math.max(...data.map((d) => d.hours), 1);

  return (
    <section className="px-4 mt-6">
      <div className="mb-3">
        <h2 className="text-sm font-bold text-[#1a1a1a]">روند ۶ ماهه</h2>
        <p className="text-[10px] text-gray-400 mt-0.5">ساعت تمرین ماهانه</p>
      </div>

      <div className="rounded-2xl border border-gray-100 p-4">
        <div className="flex items-end justify-between gap-1.5 h-[90px]">
          {data.map((month, i) => {
            const height = (month.hours / maxHours) * 100;
            const isLatest = i === data.length - 1;

            return (
              <div key={month.month} className="flex flex-col items-center gap-1 flex-1">
                <span className="text-[9px] text-gray-400 tabular-nums">{month.hours}h</span>
                <div className="w-full flex items-end justify-center h-[60px]">
                  <div
                    className={`w-full max-w-[24px] rounded-md transition-all ${
                      isLatest ? "bg-[#1a3a6e]" : "bg-[#d9e8ed]"
                    }`}
                    style={{ height: `${Math.max(height, 6)}%` }}
                  />
                </div>
                <span
                  className={`text-[9px] font-medium ${
                    isLatest ? "text-[#1a3a6e]" : "text-gray-400"
                  }`}
                >
                  {month.month}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
