import type { TeacherProfile } from "@/lib/mock-classes";

export default function TeachersSection({
  teachers,
}: {
  teachers: TeacherProfile[];
}) {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <h3 className="text-sm font-bold text-[#1a1a1a]">اساتید من</h3>
        <span className="text-[10px] text-gray-400">{teachers.length} استاد</span>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide">
        {teachers.map((teacher) => (
          <article
            key={teacher.id}
            className="shrink-0 w-[140px] rounded-2xl border border-gray-100 p-3.5 hover:shadow-sm transition-shadow"
          >
            <div className="flex flex-col items-center text-center">
              <div className="relative mb-2.5">
                <div className="w-12 h-12 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center text-base font-bold">
                  {teacher.avatar}
                </div>
                {teacher.status === "active" && (
                  <span className="absolute bottom-0 left-0 w-3 h-3 bg-emerald-400 border-2 border-white rounded-full" />
                )}
              </div>

              <h4 className="text-xs font-bold text-[#1a1a1a] leading-tight">
                {teacher.name}
              </h4>
              <p className="text-[9px] text-gray-400 mt-0.5 leading-tight" dir="ltr">
                {teacher.nameEn}
              </p>

              <p className="text-[10px] text-gray-500 mt-2 leading-tight">
                {teacher.specialty}
              </p>

              <div className="flex items-center gap-2 mt-2.5 text-[10px]">
                <span className="flex items-center gap-0.5 text-amber-500 font-medium">
                  <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                  </svg>
                  {teacher.rating}
                </span>
                <span className="text-gray-300">·</span>
                <span className="text-gray-400">{teacher.totalSessions} جلسه</span>
              </div>

              <p className="text-[9px] text-gray-400 mt-2">
                آخرین کلاس: {teacher.lastClass}
              </p>

              {teacher.status === "past" && (
                <span className="mt-2 text-[9px] font-medium text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
                  دوره تمام‌شده
                </span>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
