import Link from "next/link";
import { getArticles, getLearningPaths } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo";
import { ArrowUpRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Admin · Chemen",
  path: "/admin/chemen",
});

export default async function AdminPathsPage() {
  const [paths, articles] = await Promise.all([
    getLearningPaths(),
    getArticles(),
  ]);
  const articleMap = new Map(articles.map((a) => [a.slug, a]));

  return (
    <div className="space-y-8">
      <header>
        <h1 className="font-display text-3xl tracking-tight text-ink">Chemen</h1>
        <p className="mt-2 text-sm text-muted">
          Òdone leson yo nan chak chemen. Aplikasyon tire ak depoze konplè vini
          ak Supabase aktif.
        </p>
      </header>

      <div className="space-y-6">
        {paths.map((p) => (
          <article
            key={p.id}
            className="rounded-2xl border border-royal/10 bg-white/70 p-6"
          >
            <header className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-xl text-ink">{p.title_ht}</h2>
                <p className="text-sm text-muted">{p.description_ht}</p>
              </div>
              <Badge variant="muted">{p.audience}</Badge>
            </header>

            <ol className="space-y-2 text-sm">
              {p.lesson_slugs.map((slug, i) => {
                const a = articleMap.get(slug);
                return (
                  <li
                    key={slug}
                    className="flex items-center gap-3 rounded-xl border border-royal/10 bg-cream/60 px-4 py-2"
                  >
                    <span className="font-display text-xs font-semibold text-gold-600">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-ink">
                      {a?.title_ht ?? slug}
                    </span>
                    {a && (
                      <Link
                        href={`/admin/atik/${a.slug}`}
                        className="text-xs text-royal hover:underline"
                      >
                        Modifye <ArrowUpRight className="inline h-3 w-3" />
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>

            <div className="mt-5">
              <Button size="sm" variant="secondary" disabled>
                Reòdone (vini ak Supabase)
              </Button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
