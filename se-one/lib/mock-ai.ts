export type AIMode = "conversation" | "grammar" | "vocabulary" | "writing" | "pronunciation";

export type ChatMessage = {
  id: string;
  role: "user" | "assistant";
  content: string;
  time?: string;
};

export type QuickPrompt = {
  id: string;
  text: string;
  mode: AIMode;
};

export type RecentSession = {
  id: string;
  title: string;
  mode: AIMode;
  preview: string;
  date: string;
};

export const aiModes: { key: AIMode; label: string; icon: string }[] = [
  { key: "conversation", label: "مکالمه", icon: "💬" },
  { key: "grammar", label: "گرامر", icon: "📝" },
  { key: "vocabulary", label: "لغت", icon: "📚" },
  { key: "writing", label: "نوشتار", icon: "✍️" },
  { key: "pronunciation", label: "تلفظ", icon: "🎙️" },
];

export const quickPrompts: QuickPrompt[] = [
  { id: "1", text: "Let's practice ordering food at a restaurant", mode: "conversation" },
  { id: "2", text: "Explain Present Perfect with examples", mode: "grammar" },
  { id: "3", text: "What does 'procrastinate' mean?", mode: "vocabulary" },
  { id: "4", text: "Check my essay introduction", mode: "writing" },
  { id: "5", text: "How to pronounce 'through' and 'though'?", mode: "pronunciation" },
  { id: "6", text: "Role-play a job interview", mode: "conversation" },
];

export const recentSessions: RecentSession[] = [
  {
    id: "1",
    title: "تمرین مکالمه — رستوران",
    mode: "conversation",
    preview: "Great! I'd like a table for two, please...",
    date: "دیروز",
  },
  {
    id: "2",
    title: "بررسی گرامر — Past Tense",
    mode: "grammar",
    preview: "The past simple is used for completed actions...",
    date: "۲ روز پیش",
  },
  {
    id: "3",
    title: "واژگان — Business English",
    mode: "vocabulary",
    preview: "Stakeholder, revenue, quarterly report...",
    date: "۴ روز پیش",
  },
];

export const welcomeMessage: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    "سلام سپنتا! 👋 من دستیار آموزشی سِ وان هستم.\n\nمی‌تونم در مکالمه، گرامر، لغت، نوشتار و تلفظ کمکت کنم. یک حالت انتخاب کن یا سوالت رو بپرس!",
};

export function getMockResponse(input: string, mode: AIMode): string {
  const lower = input.toLowerCase();

  if (mode === "conversation") {
    if (lower.includes("restaurant") || lower.includes("food") || lower.includes("order")) {
      return "Great choice! Let's start:\n\n**Waiter:** Good evening! Welcome to Se One Café. Are you ready to order?\n\n**Your turn:** Try responding in English. For example:\n\"Yes, I'd like the grilled chicken with a side salad, please.\"\n\n💡 Tip: Use polite phrases like \"I'd like...\" or \"Could I have...\"";
    }
    if (lower.includes("interview") || lower.includes("job")) {
      return "Let's do a job interview role-play!\n\n**Interviewer:** Tell me about yourself and why you're interested in this position.\n\n**Your turn:** Start with:\n\"Thank you for having me. My name is... and I'm passionate about...\"\n\nRemember: Keep it concise, confident, and relevant!";
    }
    return "That's a great topic to practice! Let me start:\n\n\"Hi! How was your weekend? Did you do anything interesting?\"\n\n**Your turn:** Reply in English — try using at least 3 sentences. I'll give you feedback on your response! 🎯";
  }

  if (mode === "grammar") {
    if (lower.includes("present perfect")) {
      return "**Present Perfect** = have/has + past participle\n\n✅ **Uses:**\n• Experiences: *I have visited London.*\n• Recent past: *She has just arrived.*\n• Unfinished time: *I have lived here for 5 years.*\n\n❌ **vs Past Simple:**\n• *I went* (specific time) → *I have been* (no specific time)\n\n📝 **Practice:** Complete this — \"I ___ (never/try) sushi before.\"";
    }
    return "I'd be happy to explain! Based on your question, here's a quick tip:\n\n**Subject + Verb + Object** is the basic English sentence structure.\n\nFor example:\n• ✅ *She reads books every day.*\n• ❌ *She books reads every day.*\n\nSend me a sentence and I'll check the grammar for you! ✍️";
  }

  if (mode === "vocabulary") {
    if (lower.includes("procrastinate")) {
      return "**Procrastinate** /prəˈkræstɪneɪt/\n\n📖 **Meaning:** To delay doing something that you should do\n\n🇮🇷 **فارسی:** به تأخیر انداختن، وقت تلف کردن\n\n**Examples:**\n• *Stop procrastinating and start studying!*\n• *I tend to procrastinate when I'm tired.*\n\n**Synonyms:** delay, postpone, put off";
    }
    return "Send me any English word and I'll provide:\n\n• Definition & pronunciation\n• Persian translation\n• Example sentences\n• Synonyms & antonyms\n\nTry asking: \"What does 'resilient' mean?\" 📚";
  }

  if (mode === "writing") {
    return "I'd love to review your writing! Here's what I check:\n\n✅ Grammar & spelling\n✅ Sentence structure\n✅ Vocabulary range\n✅ Coherence & flow\n✅ Formal/informal tone\n\n**Paste your text** and I'll give detailed feedback with corrections highlighted.\n\n💡 For IELTS Writing, mention if it's Task 1 or Task 2!";
  }

  if (mode === "pronunciation") {
    if (lower.includes("through") || lower.includes("though")) {
      return "**Through** /θruː/ — sounds like \"throo\" (با صدای «ث»)\n**Though** /ðoʊ/ — sounds like \"thoh\" (با صدای «ذ»)\n\n🎙️ **Key difference:**\n• *through* = از میان، در طول\n• *though* = اگرچه، با این حال\n\n**Practice sentence:**\n*\"I walked through the door, though I was tired.\"*\n\nTry reading it aloud! 🔊";
    }
    return "Send me a word or sentence and I'll help with:\n\n• IPA phonetic transcription\n• Syllable breakdown\n• Common pronunciation mistakes for Persian speakers\n• Audio practice tips\n\nTry: \"How do I pronounce 'comfortable'?\" 🎙️";
  }

  return "I'm here to help you improve your English! Feel free to ask me anything. 😊";
}
