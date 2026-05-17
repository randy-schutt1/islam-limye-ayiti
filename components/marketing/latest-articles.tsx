import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getArticles, getCategories } from "@/lib/content";
import { ArticleCard } from "./article-card";

export async function LatestArticles() {
  const [articles, categories] = await Promise.all([
    getArticles({ limit: 3 }),
    getCategories(),
  ]);
  const catMap = new Map(categories.map((c) => [c.slug, c.title_ht]));

  return (
    <section aria-labelledby="latest-title" className="bg-cream">
      <div className="mx-auto max-w-6xl px-6 py-20 md:py-24">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
              Dènye lekti
            </p>
            <h2
              id="latest-title"
              className="font-display text-3xl tracking-tight text-ink md:text-4xl"
            >
              Dènye atik nou yo.
            </h2>
          </div>
          <Link
            href="/atik"
            className="inline-flex items-center gap-1 text-sm font-medium text-royal hover:underline"
          >
            Wè tout atik <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {articles.map((a) => (
            <ArticleCard
              key={a.id}
              article={a}
              categoryTitle={catMap.get(a.category_slug)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
