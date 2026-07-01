type LevelData = {
  level: string;
  label: string;
  labelFa: string;
  progressToNext: number;
  nextLevel: string;
  wordsLearned: number;
  totalHours: number;
  streak: number;
};

export default function LevelHero({ level }: { level: LevelData }) {
  const radius = 48;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (level.progressToNext / 100) * circumference;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-[#1a3a6e] to-[#006d5b] text-white p-5 relative overflow-hidden">
      <div className="absolute -left-8 -top-8 w-32 h-32 rounded-full bg-white/5" />
      <div className="absolute -right-6 -bottom-10 w-28 h-28 rounded-full bg-white/5" />

      <div className="relative flex items-center gap-4">
        <div className="relative shrink-0">
          <svg width="110" height="110" viewBox="0 0 110 110" className="-rotate-90">
            <circle cx="55" cy="55" r={radius} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth="6" />
            <circle
              cx="55"
              cy="55"
              r={radius}
              fill="none"
              stroke="#e9c46a"
              strokeWidth="6"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold">{level.level}</span>
            <span className="text-[9px] text-white/60 mt-0.5">{level.labelFa}</span>
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <p className="text-xs text-white/70 mb-1">تا سطح {level.nextLevel}</p>
          <p className="text-3xl font-bold leading-none mb-3">{level.progressToNext}%</p>

          <div className="grid grid-cols-3 gap-2">
            {[
              { value: level.wordsLearned.toLocaleString("fa-IR"), label: "واژه" },
              { value: level.totalHours.toString(), label: "ساعت" },
              { value: level.streak.toString(), label: "روز 🔥" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-sm font-bold">{stat.value}</p>
                <p className="text-[9px] text-white/60">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
