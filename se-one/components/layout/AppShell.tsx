import AppHeader from "./AppHeader";
import BottomNav from "./BottomNav";

export default function AppShell({
  children,
  scroll = true,
}: {
  children: React.ReactNode;
  scroll?: boolean;
}) {
  return (
    <div className="h-[100dvh] bg-[#006d5b] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      <div className="relative w-full max-w-[420px] h-full max-h-[800px] bg-white rounded-[28px] overflow-hidden flex flex-col shadow-2xl">
        <AppHeader />
        <main
          className={`flex-1 min-h-0 flex flex-col ${
            scroll ? "overflow-y-auto overscroll-contain" : "overflow-hidden"
          }`}
        >
          {children}
        </main>
        <BottomNav />
      </div>
    </div>
  );
}
