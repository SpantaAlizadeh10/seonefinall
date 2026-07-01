"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { dashboardUser } from "@/lib/mock-dashboard";

type SidebarMenuProps = {
  open: boolean;
  onClose: () => void;
};

const menuItems = [
  {
    href: "/",
    label: "خانه",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1V9.5z" />
      </svg>
    ),
  },
  {
    href: "/classes",
    label: "کلاس‌ها",
    badge: 3,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
      </svg>
    ),
  },
  {
    href: "/dashboard",
    label: "داشبورد",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    href: "/ai",
    label: "هوش مصنوعی",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M12 2a4 4 0 0 1 4 4c0 1.5-.8 2.8-2 3.4V11h3a3 3 0 0 1 3 3v1h-2v3h-2v-3H9v3H7v-3H5v-1a3 3 0 0 1 3-3h3V9.4A4 4 0 0 1 12 2z" />
      </svg>
    ),
  },
  {
    href: "/progress",
    label: "پیشرفت",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 20V10" />
        <path d="M12 20V4" />
        <path d="M6 20v-6" />
      </svg>
    ),
  },
  {
    href: "#notifications",
    label: "اعلان‌ها",
    badge: 2,
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
        <path d="M13.73 21a2 2 0 0 1-3.46 0" />
      </svg>
    ),
  },
];

const secondaryItems = [
  {
    href: "#settings",
    label: "تنظیمات",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="3" />
        <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
      </svg>
    ),
  },
  {
    href: "#support",
    label: "پشتیبانی",
    icon: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

const resourceItems = [
  { label: "اخبار Oxford", color: "#002147", emoji: "📰" },
  { label: "منابع IELTS", color: "#006d5b", emoji: "📝" },
  { label: "واژه‌نامه", color: "#3B82F6", emoji: "📚" },
  { label: "پادکست‌ها", color: "#e9c46a", emoji: "🎧" },
];

function NavItem({
  href,
  label,
  icon,
  badge,
  active,
  onClick,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  active: boolean;
  onClick: () => void;
}) {
  const inner = (
    <>
      {active && (
        <span className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-[#1a3a6e] rounded-l-full" />
      )}
      <span className={`shrink-0 ${active ? "text-[#1a3a6e]" : "text-gray-400"}`}>
        {icon}
      </span>
      <span className="flex-1 text-sm font-medium">{label}</span>
      {badge !== undefined && (
        <span className="min-w-[20px] h-5 px-1.5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center">
          {badge}
        </span>
      )}
    </>
  );

  const className = `relative flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors ${
    active
      ? "bg-[#1a3a6e]/8 text-[#1a3a6e]"
      : "text-gray-600 hover:bg-gray-50"
  }`;

  if (href.startsWith("#")) {
    return (
      <button type="button" onClick={onClick} className={`w-full ${className}`}>
        {inner}
      </button>
    );
  }

  return (
    <Link href={href} onClick={onClick} className={className}>
      {inner}
    </Link>
  );
}

export default function SidebarMenu({ open, onClose }: SidebarMenuProps) {
  const pathname = usePathname();
  const { user, logout } = useAuth();

  const profile = user ?? {
    name: dashboardUser.name,
    grade: dashboardUser.grade,
    avatar: dashboardUser.avatar,
  };

  useEffect(() => {
    if (!open) return;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open, onClose]);

  if (!open) return null;

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    if (href.startsWith("#")) return false;
    return pathname.startsWith(href);
  };

  return (
    <div dir="ltr" className="absolute inset-0 z-50">
      <button
        type="button"
        aria-label="بستن منو"
        onClick={onClose}
        className="absolute inset-0 bg-black/30 backdrop-blur-[2px]"
      />

      <aside className="absolute top-0 right-0 w-[88%] max-w-[300px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-right duration-200">
        {/* Brand */}
        <div className="px-5 pt-5 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#006d5b] to-[#1a3a6e] flex items-center justify-center">
              <svg width="20" height="20" viewBox="0 0 28 28" fill="none">
                <path d="M14 2L26 8.5V19.5L14 26L2 19.5V8.5L14 2Z" fill="white" fillOpacity="0.9" />
              </svg>
            </div>
            <div className="leading-tight">
              <p className="text-sm font-bold text-[#1a1a1a]">Se On Academy</p>
              <p className="text-[10px] text-gray-400">آموزش زبان انگلیسی</p>
            </div>
          </div>

          {/* Search */}
          <div className="relative mt-4">
            <svg
              width="15"
              height="15"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#9ca3af"
              strokeWidth="2"
              className="absolute right-3 top-1/2 -translate-y-1/2"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <input
              type="search"
              placeholder="جستجو..."
              className="w-full bg-gray-50 border border-gray-100 rounded-xl pr-9 pl-3 py-2.5 text-sm text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#1a3a6e]/10"
            />
          </div>
        </div>

        {/* Scrollable nav */}
        <div className="flex-1 overflow-y-auto px-3">
          <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider mb-2">
            منو
          </p>
          <nav className="space-y-0.5">
            {menuItems.map((item) => (
              <NavItem
                key={item.href}
                {...item}
                active={isActive(item.href)}
                onClick={onClose}
              />
            ))}
          </nav>

          <div className="mt-3 space-y-0.5">
            {secondaryItems.map((item) => (
              <NavItem
                key={item.href}
                {...item}
                active={false}
                onClick={onClose}
              />
            ))}
          </div>

          <p className="px-3 text-[10px] font-semibold text-gray-400 uppercase tracking-wider mt-5 mb-2">
            منابع
          </p>
          <div className="space-y-0.5">
            {resourceItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={onClose}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors"
              >
                <span
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm shrink-0"
                  style={{ backgroundColor: `${item.color}12` }}
                >
                  {item.emoji}
                </span>
                <span className="flex-1 text-sm font-medium text-right">{item.label}</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#d1d5db" strokeWidth="2">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        </div>

        {/* Theme toggle */}
        <div className="px-5 py-3">
          <div className="flex items-center bg-gray-50 rounded-xl p-1 border border-gray-100">
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white shadow-sm text-xs font-medium text-[#1a3a6e]"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="5" />
                <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2" />
              </svg>
              روشن
            </button>
            <button
              type="button"
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium text-gray-400"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
              تاریک
            </button>
          </div>
        </div>

        {/* User footer */}
        <div className="px-4 py-4 border-t border-gray-100">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#1a3a6e] text-white flex items-center justify-center text-sm font-bold shrink-0">
              {profile.avatar}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-[#1a1a1a] truncate">
                {profile.name}
              </p>
              <p className="text-[11px] text-gray-400 truncate">
                {profile.grade}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                logout();
              }}
              aria-label="خروج"
              className="w-9 h-9 rounded-xl bg-gray-50 border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                <polyline points="16 17 21 12 16 7" />
                <line x1="21" y1="12" x2="9" y2="12" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
