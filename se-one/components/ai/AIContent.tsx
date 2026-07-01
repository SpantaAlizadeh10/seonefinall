"use client";

import { useRef, useState, useEffect } from "react";
import {
  aiModes as mockModes,
  quickPrompts as mockPrompts,
  recentSessions as mockSessions,
  welcomeMessage,
  getMockResponse,
  type AIMode,
} from "@/lib/mock-ai";
import { aiApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { AiMode, QuickPrompt, AiSession, ChatMessage } from "@/lib/api/types";
import { ApiClientError } from "@/lib/api/client";
import ModeSelector from "./ModeSelector";
import ChatBubble from "./ChatBubble";
import QuickPrompts from "./QuickPrompts";
import RecentSessions from "./RecentSessions";
import { ApiBanner } from "@/components/ui/PageLoader";

export default function AIContent() {
  const [mode, setMode] = useState<AIMode>("conversation");
  const [messages, setMessages] = useState<ChatMessage[]>([welcomeMessage]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showHistory, setShowHistory] = useState(true);
  const [sessionId, setSessionId] = useState<string | undefined>();
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const { data: modes } = useApiData<AiMode[]>(
    () => aiApi.getModes(),
    mockModes as AiMode[]
  );

  const { data: prompts, error, source } = useApiData<QuickPrompt[]>(
    () => aiApi.getPrompts(),
    mockPrompts as QuickPrompt[]
  );

  const { data: sessions } = useApiData<AiSession[]>(
    () => aiApi.getSessions(),
    mockSessions as AiSession[]
  );

  const scrollToBottom = () => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || isTyping) return;

    setShowHistory(false);
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await aiApi.chat(trimmed, mode, sessionId);
      setSessionId(res.sessionId);
      setMessages((prev) => [...prev, res.message]);
    } catch (err) {
      const fallback: ChatMessage = {
        id: `ai-${Date.now()}`,
        role: "assistant",
        content:
          err instanceof ApiClientError && err.status === 0
            ? getMockResponse(trimmed, mode)
            : getMockResponse(trimmed, mode),
      };
      setMessages((prev) => [...prev, fallback]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  const handleModeChange = (newMode: AIMode) => {
    setMode(newMode);
    setSessionId(undefined);
    const modeLabel = modes.find((m) => m.key === newMode)?.label;
    setMessages([
      welcomeMessage,
      {
        id: `mode-${Date.now()}`,
        role: "assistant",
        content: `حالت **${modeLabel}** فعال شد. سوالت رو بپرس یا یکی از پیشنهادها رو انتخاب کن!`,
      },
    ]);
    setShowHistory(true);
  };

  const filteredPrompts = prompts.filter((p) => p.mode === mode);

  return (
    <div className="flex flex-col flex-1 min-h-0">
      <div className="shrink-0 px-4 pt-5 pb-3">
        <div className="flex items-center gap-3 mb-1">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#1a3a6e] to-[#006d5b] flex items-center justify-center text-white text-lg">
            ✨
          </div>
          <div>
            <h1 className="text-lg font-bold text-[#1a1a1a]">دستیار هوشمند</h1>
            <p className="text-[11px] text-gray-400">تمرین انگلیسی با AI</p>
          </div>
        </div>
        <ModeSelector mode={mode} modes={modes} onChange={handleModeChange} />
      </div>

      <ApiBanner message={error} source={source} />

      <div className="flex-1 overflow-y-auto px-4 min-h-0">
        {showHistory && messages.length <= 2 && (
          <RecentSessions sessions={sessions} />
        )}

        <div className="space-y-3 py-2">
          {messages.map((msg) => (
            <ChatBubble key={msg.id} message={msg} />
          ))}

          {isTyping && (
            <div className="flex items-center gap-2 px-1">
              <div className="w-7 h-7 rounded-full bg-[#1a3a6e] flex items-center justify-center text-white text-xs">
                AI
              </div>
              <div className="flex gap-1 px-3 py-2.5 rounded-2xl bg-gray-100">
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:0ms]" />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:150ms]" />
                <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce [animation-delay:300ms]" />
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>
      </div>

      {!isTyping && (
        <QuickPrompts
          prompts={filteredPrompts.length > 0 ? filteredPrompts : prompts}
          onSelect={(text) => sendMessage(text)}
        />
      )}

      <form
        onSubmit={handleSubmit}
        className="shrink-0 px-4 py-3 border-t border-gray-100 bg-white"
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            aria-label="ضبط صدا"
            className="w-9 h-9 rounded-full bg-gray-100 text-gray-500 flex items-center justify-center shrink-0 hover:bg-gray-200 transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
              <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
              <line x1="12" y1="19" x2="12" y2="23" />
              <line x1="8" y1="23" x2="16" y2="23" />
            </svg>
          </button>

          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="سوالت رو بپرس..."
            className="flex-1 bg-[#d9e8ed] rounded-2xl px-4 py-2.5 text-sm text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#1a3a6e]/15 transition-shadow"
          />

          <button
            type="submit"
            disabled={!input.trim() || isTyping}
            className="w-9 h-9 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center shrink-0 hover:bg-[#15305c] transition-colors disabled:opacity-40 disabled:cursor-not-allowed active:scale-95"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="rotate-180">
              <line x1="22" y1="2" x2="11" y2="13" />
              <polygon points="22 2 15 22 11 13 2 9 22 2" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
