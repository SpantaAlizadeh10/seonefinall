import type { QuickPrompt } from "@/lib/api/types";

export default function QuickPrompts({
  prompts,
  onSelect,
}: {
  prompts: QuickPrompt[];
  onSelect: (text: string) => void;
}) {
  return (
    <div className="shrink-0 px-4 pb-2">
      <p className="text-[10px] text-gray-400 mb-2">پیشنهادها</p>
      <div className="flex gap-2 overflow-x-auto pb-1">
        {prompts.map((prompt) => (
          <button
            key={prompt.id}
            type="button"
            onClick={() => onSelect(prompt.text)}
            className="shrink-0 text-[11px] font-medium text-[#1a3a6e] bg-[#d9e8ed]/60 border border-[#d9e8ed] px-3 py-2 rounded-xl hover:bg-[#d9e8ed] transition-colors text-left"
            dir="ltr"
          >
            {prompt.text}
          </button>
        ))}
      </div>
    </div>
  );
}
