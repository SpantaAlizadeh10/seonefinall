import type { Article } from "@/lib/api/types";

export default function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="flex gap-3 rounded-2xl border border-gray-100 p-3.5 hover:bg-gray-50/80 hover:shadow-sm transition-all">
      <div
        className="w-1 self-stretch rounded-full shrink-0"
        style={{ backgroundColor: article.color }}
      />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1.5 flex-wrap">
          <span
            className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
            style={{
              backgroundColor: `${article.color}12`,
              color: article.color,
            }}
          >
            {article.categoryLabel}
          </span>
          {article.tag && (
            <span className="text-[9px] text-gray-400">{article.tag}</span>
          )}
        </div>

        <h3 className="text-sm font-bold text-[#1a1a1a] leading-snug mb-1">
          {article.title}
        </h3>
        <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2 mb-2">
          {article.excerpt}
        </p>

        <div className="flex items-center justify-between text-[10px] text-gray-400">
          <span>{article.author}</span>
          <div className="flex items-center gap-2">
            <span>{article.date}</span>
            <span>·</span>
            <span>{article.readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
