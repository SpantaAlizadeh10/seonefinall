import type { Article } from "@/lib/api/types";

function OxfordBadge() {
  return (
    <div className="flex items-center gap-1.5">
      <div className="w-5 h-5 rounded bg-[#002147] flex items-center justify-center">
        <span className="text-[8px] font-bold text-white">Ox</span>
      </div>
      <span className="text-xs font-bold text-[#002147]">Oxford News</span>
    </div>
  );
}

export default function OxfordNewsSection({ items }: { items: Article[] }) {
  return (
    <section className="mt-6">
      <div className="flex items-center justify-between px-4 mb-3">
        <OxfordBadge />
        <span className="text-[10px] text-gray-400">{items.length} خبر جدید</span>
      </div>

      <div className="flex gap-3 overflow-x-auto px-4 pb-1 scrollbar-hide">
        {items.map((item) => (
          <article
            key={item.id}
            className="shrink-0 w-[260px] rounded-2xl border border-[#002147]/10 bg-[#f8fafb] p-4 hover:shadow-sm transition-shadow"
          >
            {item.tag && (
              <span className="inline-block text-[9px] font-bold text-[#002147] bg-[#002147]/8 px-2 py-0.5 rounded-full mb-2">
                {item.tag}
              </span>
            )}
            <h3 className="text-sm font-bold text-[#1a1a1a] leading-snug mb-1.5 line-clamp-2">
              {item.title}
            </h3>
            <p className="text-[11px] text-gray-500 leading-relaxed line-clamp-2 mb-3">
              {item.excerpt}
            </p>
            <div className="flex items-center justify-between text-[10px] text-gray-400">
              <span>{item.date}</span>
              <span>{item.readTime}</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
