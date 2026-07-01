import type { ChatMessage } from "@/lib/api/types";

function formatContent(text: string) {
  return text.split("\n").map((line, i) => {
    const parts = line.split(/(\*\*[^*]+\*\*)/g);
    return (
      <span key={i}>
        {i > 0 && <br />}
        {parts.map((part, j) =>
          part.startsWith("**") && part.endsWith("**") ? (
            <strong key={j} className="font-semibold">
              {part.slice(2, -2)}
            </strong>
          ) : (
            <span key={j}>{part}</span>
          )
        )}
      </span>
    );
  });
}

export default function ChatBubble({ message }: { message: ChatMessage }) {
  const isUser = message.role === "user";

  return (
    <div className={`flex gap-2 ${isUser ? "flex-row-reverse" : ""}`}>
      {!isUser && (
        <div className="w-7 h-7 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center text-[10px] font-bold shrink-0 mt-1">
          AI
        </div>
      )}

      <div
        className={`max-w-[85%] px-3.5 py-2.5 rounded-2xl text-sm leading-relaxed ${
          isUser
            ? "bg-[#1a3a6e] text-white rounded-tl-sm"
            : "bg-gray-100 text-[#1a1a1a] rounded-tr-sm"
        }`}
        dir={isUser ? "ltr" : "auto"}
      >
        {formatContent(message.content)}
      </div>
    </div>
  );
}
