import type { ProgressData } from "@/lib/api/types";

type CefrLevel = ProgressData["cefrLevels"][number];

export default function LevelPath({ levels }: { levels: CefrLevel[] }) {
  return (
    <section className="px-4 mt-5">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">مسیر سطح‌بندی CEFR</h2>

      <div className="flex items-center justify-between relative">
        <div className="absolute top-[14px] right-4 left-4 h-0.5 bg-gray-100 z-0" />

        {levels.map((level) => (
          <div key={level.key} className="flex flex-col items-center z-10 relative">
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold border-2 transition-colors ${
                level.status === "completed"
                  ? "bg-[#1a3a6e] text-white border-[#1a3a6e]"
                  : level.status === "current"
                    ? "bg-[#e9c46a] text-[#1a1a1a] border-[#e9c46a] ring-4 ring-[#e9c46a]/25"
                    : "bg-white text-gray-300 border-gray-200"
              }`}
            >
              {level.status === "completed" ? (
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              ) : (
                level.key
              )}
            </div>
            <span
              className={`text-[9px] font-medium mt-1.5 ${
                level.status === "current"
                  ? "text-[#1a3a6e] font-bold"
                  : level.status === "completed"
                    ? "text-gray-500"
                    : "text-gray-300"
              }`}
            >
              {level.key}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
