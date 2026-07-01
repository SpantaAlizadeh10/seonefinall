import { aiModes } from "@/lib/mock-ai";
import type { AiSession } from "@/lib/api/types";

export default function RecentSessions({
  sessions,
}: {
  sessions: AiSession[];
}) {
  return (
    <section className="mb-4">
      <h3 className="text-xs font-bold text-[#1a1a1a] mb-2.5">گفتگوهای اخیر</h3>
      <div className="space-y-2">
        {sessions.map((session) => {
          const modeInfo = aiModes.find((m) => m.key === session.mode);
          return (
            <button
              key={session.id}
              type="button"
              className="w-full flex items-center gap-3 rounded-xl border border-gray-100 px-3 py-2.5 hover:bg-gray-50 transition-colors text-right"
            >
              <span className="text-base shrink-0">{modeInfo?.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#1a1a1a] truncate">
                  {session.title}
                </p>
                <p className="text-[10px] text-gray-400 truncate mt-0.5" dir="ltr">
                  {session.preview}
                </p>
              </div>
              <span className="text-[9px] text-gray-400 shrink-0">
                {session.date}
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
