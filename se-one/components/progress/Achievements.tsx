import type { ProgressData } from "@/lib/api/types";

type Achievement = ProgressData["achievements"][number];

export default function Achievements({ items }: { items: Achievement[] }) {
  const unlocked = items.filter((a) => a.unlocked).length;

  return (
    <section className="px-4 mt-6">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-sm font-bold text-[#1a1a1a]">دستاوردها</h2>
        <span className="text-[10px] text-gray-400">
          {unlocked}/{items.length} باز شده
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2.5">
        {items.map((item) => (
          <div
            key={item.id}
            className={`rounded-xl border p-3 text-center transition-colors ${
              item.unlocked
                ? "border-gray-100 bg-white"
                : "border-gray-50 bg-gray-50/50 opacity-50"
            }`}
          >
            <span className="text-2xl block mb-1.5">{item.icon}</span>
            <p className="text-[10px] font-bold text-[#1a1a1a] leading-tight">
              {item.title}
            </p>
            <p className="text-[8px] text-gray-400 mt-1 leading-tight">
              {item.unlocked ? item.date : item.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
