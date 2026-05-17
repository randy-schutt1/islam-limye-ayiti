import { getArticles, getCategories } from "@/lib/content";
import { ArticleCard } from "@/components/marketing/article-card";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Atik",
  description: "Tout atik nou yo — pou aprann san presyon.",
  path: "/atik",
});

export default async function ArticlesIndex() {
  const [articles, categories] = await Promise.all([
    getArticles(),
    getCategories(),
  ]);
  const catMap = new Map(categories.map((c) => [c.slug, c.title_ht]));

  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          Bibliyotèk
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Atik yo.
        </h1>
        <p className="mt-4 text-lg text-muted">
          Eksplikasyon kout, klè, ak sous yo. Pa gen presyon — pran tan w.
        </p>
      </header>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <ArticleCard
            key={a.id}
            article={a}
            categoryTitle={catMap.get(a.category_slug)}
          />
        ))}
      </div>
    </div>
  );
}
