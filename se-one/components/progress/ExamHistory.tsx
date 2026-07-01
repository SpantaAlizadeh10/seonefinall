import type { ProgressData } from "@/lib/api/types";

type ExamScore = ProgressData["examScores"][number];

const typeColors: Record<string, string> = {
  speaking: "#1a3a6e",
  writing: "#e9c46a",
  grammar: "#006d5b",
  listening: "#769382",
};

const typeLabels: Record<string, string> = {
  speaking: "مکالمه",
  writing: "نوشتار",
  grammar: "گرامر",
  listening: "شنیداری",
};

export default function ExamHistory({ scores }: { scores: ExamScore[] }) {
  return (
    <section className="px-4 mt-6">
      <h2 className="text-sm font-bold text-[#1a1a1a] mb-3">نتایج آزمون‌ها</h2>

      <div className="space-y-2">
        {scores.map((exam) => {
          const percent = (exam.score / exam.maxScore) * 100;
          const color = typeColors[exam.type];

          return (
            <div
              key={exam.id}
              className="flex items-center gap-3 rounded-xl border border-gray-100 px-3.5 py-3"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                style={{ backgroundColor: `${color}15`, color }}
              >
                {exam.score}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-[#1a1a1a] truncate">
                  {exam.title}
                </p>
                <div className="flex items-center gap-2 mt-1">
                  <span
                    className="text-[9px] font-medium px-1.5 py-0.5 rounded-full"
                    style={{ backgroundColor: `${color}12`, color }}
                  >
                    {typeLabels[exam.type]}
                  </span>
                  <span className="text-[10px] text-gray-400">{exam.date}</span>
                </div>
              </div>

              <div className="w-12 shrink-0">
                <div className="h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${percent}%`, backgroundColor: color }}
                  />
                </div>
                <p className="text-[9px] text-gray-400 text-center mt-1">
                  /{exam.maxScore}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
