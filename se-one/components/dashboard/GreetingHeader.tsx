import type { User } from "@/lib/api/types";

type GreetingUser = Pick<User, "name" | "grade" | "streak" | "avatar">;

export default function GreetingHeader({ user }: { user: GreetingUser }) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "صبح بخیر" : hour < 17 ? "ظهر بخیر" : hour < 21 ? "عصر بخیر" : "شب بخیر";

  return (
    <header className="px-4 pt-5 pb-2">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-xs font-medium text-gray-400 tracking-wide">
            {greeting}
          </p>
          <h1 className="text-[22px] font-bold text-[#1a1a1a] leading-tight mt-0.5">
            {user.name} عزیز
          </h1>
          <p className="text-xs text-gray-400 mt-1">{user.grade}</p>
        </div>

        <div className="relative">
          <div className="w-11 h-11 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center text-base font-bold">
            {user.avatar}
          </div>
          {user.streak > 0 && (
            <span className="absolute -bottom-1 -left-1 flex items-center gap-0.5 bg-[#e9c46a] text-[#1a1a1a] text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              🔥 {user.streak}
            </span>
          )}
        </div>
      </div>
    </header>
  );
}
