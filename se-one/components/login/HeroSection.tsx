export default function HeroSection() {
  return (
    <section className="relative bg-white px-4 pt-2 pb-4 shrink-0 overflow-hidden">
      <div className="relative flex items-end justify-center h-[160px] sm:h-[180px]">
        {/* SE ONE vertical banner */}
        <div className="absolute left-1/2 -translate-x-1/2 bottom-0 z-0">
          <div className="bg-[#1a3a6e] rounded-t-lg w-[52px] h-[130px] sm:h-[150px] flex items-center justify-center">
            <span
              className="text-white font-bold text-sm sm:text-base tracking-[0.3em] select-none"
              style={{ writingMode: "vertical-rl", transform: "rotate(180deg)" }}
            >
              SE ONE
            </span>
          </div>
        </div>

        {/* Boy character */}
        <svg
          className="absolute left-[12%] sm:left-[18%] bottom-0 z-10"
          width="90"
          height="130"
          viewBox="0 0 90 130"
          fill="none"
          aria-hidden
        >
          <ellipse cx="45" cy="125" rx="30" ry="5" fill="#00000015" />
          <rect x="30" y="75" width="30" height="40" rx="8" fill="#4A90D9" />
          <rect x="25" y="85" width="12" height="25" rx="6" fill="#F5C842" />
          <rect x="53" y="85" width="12" height="25" rx="6" fill="#F5C842" />
          <rect x="22" y="70" width="46" height="12" rx="4" fill="#3B7DD8" />
          <circle cx="45" cy="48" r="22" fill="#FDBF6E" />
          <path d="M25 38 Q45 18 65 38" fill="#5C3D2E" />
          <rect x="28" y="30" width="34" height="14" rx="7" fill="#F5C842" />
          <circle cx="38" cy="48" r="3" fill="#333" />
          <circle cx="52" cy="48" r="3" fill="#333" />
          <path d="M40 56 Q45 62 50 56" stroke="#333" strokeWidth="1.5" fill="none" />
          <rect x="55" y="78" width="18" height="22" rx="3" fill="#E67E22" transform="rotate(-15 64 89)" />
        </svg>

        {/* Girl character */}
        <svg
          className="absolute right-[12%] sm:right-[18%] bottom-0 z-10"
          width="85"
          height="130"
          viewBox="0 0 85 130"
          fill="none"
          aria-hidden
        >
          <ellipse cx="42" cy="125" rx="28" ry="5" fill="#00000015" />
          <path d="M28 78 L42 75 L56 78 L54 115 L30 115 Z" fill="#E8A0BF" />
          <rect x="30" y="75" width="24" height="35" rx="4" fill="#F8F8F8" />
          <rect x="24" y="88" width="10" height="22" rx="5" fill="#FDBF6E" />
          <rect x="51" y="88" width="10" height="22" rx="5" fill="#FDBF6E" />
          <circle cx="42" cy="46" r="20" fill="#FDBF6E" />
          <path d="M22 30 Q42 10 62 30 L62 55 Q42 70 22 55 Z" fill="#3D2314" />
          <circle cx="35" cy="46" r="2.5" fill="#333" />
          <circle cx="49" cy="46" r="2.5" fill="#333" />
          <path d="M37 54 Q42 58 47 54" stroke="#333" strokeWidth="1.5" fill="none" />
          <rect x="50" y="70" width="16" height="20" rx="3" fill="#E91E8C" transform="rotate(10 58 80)" />
          <text x="58" y="62" fontSize="14" fill="#333">✌</text>
        </svg>
      </div>
    </section>
  );
}
