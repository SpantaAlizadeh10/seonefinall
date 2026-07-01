import { aiModes as defaultModes, type AIMode } from "@/lib/mock-ai";
import type { AiMode } from "@/lib/api/types";

export default function ModeSelector({
  mode,
  modes = defaultModes as AiMode[],
  onChange,
}: {
  mode: AIMode;
  modes?: AiMode[];
  onChange: (mode: AIMode) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto mt-3 pb-1 -mx-1 px-1">
      {modes.map((m) => (
        <button
          key={m.key}
          type="button"
          onClick={() => onChange(m.key as AIMode)}
          className={`flex items-center gap-1.5 shrink-0 px-3.5 py-2 rounded-full text-xs font-medium transition-all ${
            mode === m.key
              ? "bg-[#1a3a6e] text-white shadow-sm"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          <span>{m.icon}</span>
          {m.label}
        </button>
      ))}
    </div>
  );
}
