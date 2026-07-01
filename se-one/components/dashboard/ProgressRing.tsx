type ProgressData = {
  percent: number;
  label: string;
  sessionsDone: number;
  sessionsTotal: number;
};

export default function ProgressRing({ data }: { data: ProgressData }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (data.percent / 100) * circumference;

  return (
    <div className="flex items-center gap-5 rounded-2xl bg-[#f8fafb] border border-gray-100 p-5">
      <div className="relative shrink-0">
        <svg width="128" height="128" viewBox="0 0 128 128" className="-rotate-90">
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#e5e7eb"
            strokeWidth="8"
          />
          <circle
            cx="64"
            cy="64"
            r={radius}
            fill="none"
            stroke="#1a3a6e"
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            className="transition-all duration-700"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-bold text-[#1a3a6e]">{data.percent}%</span>
        </div>
      </div>

      <div className="flex-1 min-w-0">
        <h2 className="text-sm font-bold text-[#1a1a1a] mb-1">{data.label}</h2>
        <p className="text-xs text-gray-400 leading-relaxed mb-3">
          {data.sessionsDone} از {data.sessionsTotal} جلسه گذرانده شده
        </p>
        <div className="h-1.5 bg-gray-200 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#1a3a6e] rounded-full transition-all duration-700"
            style={{ width: `${data.percent}%` }}
          />
        </div>
      </div>
    </div>
  );
}
