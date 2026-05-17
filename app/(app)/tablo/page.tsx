import Link from "next/link";
import { ArrowRight, Bookmark, BookOpen, TrendingUp } from "lucide-react";
import { getArticles, getLearningPaths } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { buildMetadata } from "@/lib/seo";
import { getCurrentProfile } from "@/lib/auth";

export const metadata = buildMetadata({
  title: "Tablo",
  description: "Pwogre w, makedlivre w, ak rekòmandasyon — yon sèl plas.",
  path: "/tablo",
});

export default async function DashboardPage() {
  const [profile, articles, paths] = await Promise.all([
    getCurrentProfile(),
    getArticles({ limit: 3 }),
    getLearningPaths(),
  ]);
  const featuredPath = paths[0];
  const lastArticle = articles[0];
  const greeting = profile?.display_name
    ? `Byenvini ankò, ${profile.display_name.split(" ")[0]}.`
    : "Byenvini ankò.";

  return (
    <div className="mx-auto max-w-6xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
          {greeting}
        </h1>
        <p className="mt-2 text-muted">Men kote ou ye nan vwayaj la.</p>
      </header>

      <section className="mb-10 grid gap-4 md:grid-cols-3">
        <Stat icon={BookOpen} label="Atik li" value="0" />
        <Stat icon={TrendingUp} label="Pwogre chemen" value="0%" />
        <Stat icon={Bookmark} label="Makedlivre" value="0" />
      </section>

      {lastArticle && (
        <section className="mb-12">
          <h2 className="mb-5 font-display text-xl text-ink">
            Kontinye aprann
          </h2>
          <article className="flex flex-col gap-4 rounded-2xl border border-royal/10 bg-white/70 p-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-wider text-gold-600">
                Dènye atik
              </p>
              <h3 className="mt-1 font-display text-lg text-ink">
                {lastArticle.title_ht}
              </h3>
              <p className="mt-1 max-w-xl text-sm text-muted">
                {lastArticle.excerpt_ht}
              </p>
            </div>
            <Button asChild>
              <Link href={`/atik/${lastArticle.slug}`}>
                Kontinye <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </article>
        </section>
      )}

      {featuredPath && (
        <section className="mb-12">
          <h2 className="mb-5 font-display text-xl text-ink">Pwogre w</h2>
          <div className="rounded-2xl border border-royal/10 bg-white/70 p-6">
            <div className="mb-2 flex justify-between text-sm text-muted">
              <span>{featuredPath.title_ht}</span>
              <span>0 / {featuredPath.lesson_slugs.length}</span>
            </div>
            <Progress value={0} />
            <Button asChild variant="secondary" size="sm" className="mt-5">
              <Link href={`/chemen/${featuredPath.slug}`}>
                Wè chemen an
              </Link>
            </Button>
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-5 font-display text-xl text-ink">
          Atik ou makedlivre
        </h2>
        <p className="rounded-2xl border border-dashed border-royal/15 bg-cream p-8 text-center text-sm text-muted">
          Ou poko gen makedlivre. Sere yon atik pou jwenn li la pi vit pwochen
          fwa.
        </p>
      </section>
    </div>
  );
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-4 rounded-2xl border border-royal/10 bg-white/70 p-5">
      <span className="grid h-10 w-10 place-items-center rounded-2xl bg-royal/8 text-royal">
        <Icon className="h-5 w-5" />
      </span>
      <div>
        <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
        <p className="mt-0.5 font-display text-xl text-ink">{value}</p>
      </div>
    </div>
  );
}
