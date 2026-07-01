import AppHeader from "@/components/layout/AppHeader";
import HeroSection from "@/components/login/HeroSection";
import BottomNav from "@/components/layout/BottomNav";
import LoginFlow from "@/components/login/LoginFlow";

export default function LoginPage() {
  return (
    <div className="h-[100dvh] bg-[#006d5b] flex items-center justify-center p-3 sm:p-6 overflow-hidden">
      <div className="relative w-full max-w-[420px] h-full max-h-[800px] bg-white rounded-[28px] overflow-hidden flex flex-col shadow-2xl">
        <AppHeader />
        <HeroSection />
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain">
          <LoginFlow />
        </div>
        <BottomNav />
      </div>
    </div>
  );
}
