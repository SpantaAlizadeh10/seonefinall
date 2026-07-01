export default function CatalogHeader() {
  return (
    <header className="px-4 pt-5 pb-3">
      <p className="text-[10px] font-semibold text-[#006d5b] tracking-widest uppercase">
        Se On Academy
      </p>
      <h1 className="text-[22px] font-bold text-[#1a1a1a] leading-tight mt-1">
        کاتالوگ یادگیری
      </h1>
      <p className="text-xs text-gray-400 mt-1 leading-relaxed">
        مقالات، اخبار Oxford و منابع زبان انگلیسی
      </p>

      <div className="mt-4 relative">
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#9ca3af"
          strokeWidth="2"
          className="absolute right-3.5 top-1/2 -translate-y-1/2"
        >
          <circle cx="11" cy="11" r="8" />
          <path d="M21 21l-4.35-4.35" />
        </svg>
        <input
          type="search"
          placeholder="جستجو در مقالات و اخبار..."
          className="w-full bg-[#f8fafb] border border-gray-100 rounded-2xl pr-10 pl-4 py-3 text-sm text-[#1a1a1a] outline-none focus:ring-2 focus:ring-[#1a3a6e]/10 focus:border-[#d9e8ed] transition-all"
        />
      </div>
    </header>
  );
}
