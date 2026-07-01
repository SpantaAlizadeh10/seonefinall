import type { UpcomingSession } from "@/lib/mock-classes";

export default function NextSessionCard({ session }: { session: UpcomingSession }) {
  return (
    <section className="mx-4 mt-4 rounded-2xl bg-[#1a3a6e] text-white p-5 relative overflow-hidden">
      <div className="absolute -left-6 -top-6 w-28 h-28 rounded-full bg-white/5" />
      <div className="absolute -right-4 -bottom-8 w-32 h-32 rounded-full bg-white/5" />

      <div className="relative">
        <div className="flex items-center justify-between mb-3">
          <span className="text-[11px] font-medium bg-[#e9c46a] text-[#1a1a1a] px-2.5 py-1 rounded-full">
            جلسه بعدی
          </span>
          <span className="text-xs text-white/70">{session.startsIn}</span>
        </div>

        <h2 className="text-lg font-bold mb-1">{session.classTitle}</h2>
        <p className="text-sm text-white/80 mb-0.5">{session.topic}</p>
        <p className="text-xs text-white/60 mb-4">
          {session.teacher} · {session.date} · {session.time}
        </p>

        <button
          type="button"
          className="w-full py-3 rounded-xl bg-[#e9c46a] text-[#1a1a1a] font-semibold text-sm hover:bg-[#ddb85a] transition-colors active:scale-[0.98]"
        >
          ورود به کلاس
        </button>
      </div>
    </section>
  );
}
