import type { Article } from "@/lib/api/types";

export default function FeaturedArticle({ article }: { article: Article }) {
  return (
    <article className="mx-4 mt-4 rounded-2xl overflow-hidden relative">
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(135deg, ${article.color} 0%, #006d5b 100%)`,
        }}
      />
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxwYXRoIGQ9Ik0zNiAxOGMtOS45NDEgMC0xOCA4LjA1OS0xOCAxOHM4LjA1OSAxOCAxOCAxOCAxOC04LjA1OSAxOC0xOC04LjA1OS0xOC0xOC0xOHoiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjA4KSIvPjwvZz48L3N2Zz4=')] opacity-60" />

      <div className="relative p-5 text-white">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-[10px] font-bold bg-[#e9c46a] text-[#1a1a1a] px-2.5 py-1 rounded-full">
            {article.categoryLabel}
          </span>
          {article.tag && (
            <span className="text-[10px] font-medium bg-white/15 px-2 py-0.5 rounded-full">
              {article.tag}
            </span>
          )}
        </div>

        <h2 className="text-lg font-bold leading-snug mb-2">{article.title}</h2>
        <p className="text-xs text-white/80 leading-relaxed line-clamp-2 mb-4">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-[10px] text-white/60">
            <span>{article.author}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
          <button
            type="button"
            className="text-xs font-semibold bg-white/20 hover:bg-white/30 px-3.5 py-1.5 rounded-full transition-colors backdrop-blur-sm"
          >
            مطالعه ←
          </button>
        </div>
      </div>
    </article>
  );
}
