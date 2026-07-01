"use client";

import { catalogCategories, type ArticleCategory } from "@/lib/mock-catalog";

export default function CategoryTabs({
  active,
  onChange,
}: {
  active: ArticleCategory;
  onChange: (cat: ArticleCategory) => void;
}) {
  return (
    <div className="flex gap-2 overflow-x-auto px-4 pb-1 scrollbar-hide">
      {catalogCategories.map((cat) => (
        <button
          key={cat.key}
          type="button"
          onClick={() => onChange(cat.key)}
          className={`shrink-0 text-xs font-medium px-4 py-2 rounded-full transition-all ${
            active === cat.key
              ? "bg-[#1a3a6e] text-white shadow-sm"
              : "bg-gray-100 text-gray-500 hover:bg-gray-200"
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}
