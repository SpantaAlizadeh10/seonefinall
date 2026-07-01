import type { ProgressData } from "@/lib/api/types";

type SkillDetail = ProgressData["skills"][number];

export default function SkillCards({ skills }: { skills: SkillDetail[] }) {
  return (
    <section className="px-4 mt-6">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">جزئیات مهارت‌ها</h2>

      <div className="grid grid-cols-2 gap-2.5">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="rounded-xl border border-gray-100 p-3 hover:shadow-sm transition-shadow"
          >
            <div className="flex items-center justify-between mb-2">
              <div>
                <p className="text-xs font-bold text-[#1a1a1a]">{skill.name}</p>
                <p className="text-[9px] text-gray-400" dir="ltr">{skill.nameEn}</p>
              </div>
              <span className="text-[10px] font-medium text-emerald-500">
                +{skill.trend}%
              </span>
            </div>

            <p className="text-lg font-bold mb-1.5" style={{ color: skill.color }}>
              {skill.progress}%
            </p>

            <div className="h-1 bg-gray-100 rounded-full overflow-hidden mb-2">
              <div
                className="h-full rounded-full"
                style={{ width: `${skill.progress}%`, backgroundColor: skill.color }}
              />
            </div>

            <div className="flex items-center justify-between text-[9px] text-gray-400">
              <span>{skill.sessions} جلسه</span>
              <span>{skill.lastPractice}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
