"use client";

import { useState, useMemo } from "react";
import {
  featuredArticle,
  oxfordNews,
  catalogArticles,
} from "@/lib/mock-catalog";
import { catalogApi } from "@/lib/api/services";
import { useApiData } from "@/hooks/useApiData";
import type { Article } from "@/lib/api/types";
import CatalogHeader from "./CatalogHeader";
import CategoryTabs from "./CategoryTabs";
import FeaturedArticle from "./FeaturedArticle";
import WordStrip from "./WordStrip";
import OxfordNewsSection from "./OxfordNewsSection";
import ArticleCard from "./ArticleCard";
import { PageLoader, ApiBanner } from "@/components/ui/PageLoader";

type ArticleCategory = "all" | "articles" | "oxford" | "tips" | "culture";

export default function HomeContent() {
  const [category, setCategory] = useState<ArticleCategory>("all");

  const { data: articles, loading, error, source } = useApiData<Article[]>(
    () => catalogApi.getArticles(),
    catalogArticles as Article[]
  );

  const { data: featured } = useApiData<Article>(
    () => catalogApi.getFeatured(),
    featuredArticle as Article
  );

  const { data: oxford } = useApiData<Article[]>(
    () => catalogApi.getOxfordNews(),
    oxfordNews as Article[]
  );

  const filteredArticles = useMemo(() => {
    if (category === "all") return articles;
    if (category === "oxford") return [];
    return articles.filter((a) => a.category === category);
  }, [category, articles]);

  const showFeatured = category === "all" || category === "articles";
  const showOxford = category === "all" || category === "oxford";

  if (loading) return <PageLoader />;

  return (
    <div className="pb-5">
      <CatalogHeader />
      <ApiBanner message={error} source={source} />
      <CategoryTabs active={category} onChange={setCategory} />
      <WordStrip />

      {showFeatured && featured && <FeaturedArticle article={featured} />}
      {showOxford && <OxfordNewsSection items={oxford} />}

      <section className="px-4 mt-6">
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-sm font-bold text-[#1a1a1a]">
            {category === "oxford" ? "اخبار Oxford" : "آخرین مطالب"}
          </h2>
          <span className="text-[10px] text-gray-400">
            {(category === "oxford" ? oxford : filteredArticles).length} مورد
          </span>
        </div>

        <div className="space-y-2.5">
          {(category === "oxford" ? oxford : filteredArticles).map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
      </section>
    </div>
  );
}
