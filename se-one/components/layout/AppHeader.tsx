"use client";

import { useState } from "react";
import SidebarMenu from "./SidebarMenu";

export default function AppHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header
        dir="ltr"
        className="flex items-center justify-between px-4 py-3 bg-white border-b border-gray-100 shrink-0"
      >
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden>
            <path
              d="M14 2L26 8.5V19.5L14 26L2 19.5V8.5L14 2Z"
              fill="#3B82F6"
              stroke="#2563EB"
              strokeWidth="1"
            />
            <path
              d="M14 7L20 10.5V17.5L14 21L8 17.5V10.5L14 7Z"
              fill="#60A5FA"
            />
          </svg>
          <div className="leading-tight">
            <span className="text-sm font-bold text-[#1a3a6e] tracking-wide">
              Se On
            </span>
            <span className="block text-[10px] font-medium text-[#1a3a6e]/70 tracking-widest">
              ACADEMY
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            aria-label="اعلان‌ها"
            className="relative text-[#1a3a6e] hover:opacity-70 transition-opacity"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
              <path d="M13.73 21a2 2 0 0 1-3.46 0" />
            </svg>
            <span className="absolute top-0 right-0 w-2 h-2 rounded-full bg-[#e9c46a]" />
          </button>
          <button
            type="button"
            aria-label="منو"
            onClick={() => setMenuOpen(true)}
            className="text-[#1a3a6e] hover:opacity-70 transition-opacity"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
        </div>
      </header>

      <SidebarMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
