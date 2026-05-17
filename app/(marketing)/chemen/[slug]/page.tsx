import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, Clock } from "lucide-react";
import {
  getArticles,
  getLearningPaths,
  getPathBySlug,
  getPathProgress,
} from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { getCurrentUserId } from "@/lib/auth";

export async function generateStaticParams() {
  const paths = await getLearningPaths();
  return paths.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const path = await getPathBySlug(slug);
  if (!path) return buildMetadata({ title: "Chemen" });
  return buildMetadata({
    title: path.title_ht,
    description: path.description_ht,
    path: `/chemen/${path.slug}`,
  });
}

export default async function PathPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [path, userId, allArticles, allPaths] = await Promise.all([
    getPathBySlug(slug),
    getCurrentUserId(),
    getArticles(),
    getLearningPaths(),
  ]);
  if (!path) notFound();
  const progress = await getPathProgress(userId, path.slug);
  const articleMap = new Map(allArticles.map((a) => [a.slug, a]));
  const lessons = path.lesson_slugs.map((s) => articleMap.get(s)).filter(Boolean);
  const next = allPaths.find((p) => p.id !== path.id);

  return (
    <div className="mx-auto max-w-4xl px-6 py-16 md:py-24">
      <header className="mb-10">
        <Badge variant="muted" className="mb-4">
          Chemen · {path.audience}
        </Badge>
        <h1 className="font-display text-4xl leading-tight tracking-tight text-ink md:text-5xl">
          {path.title_ht}
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-muted">{path.description_ht}</p>
        <div className="mt-6 flex items-center gap-3 text-sm text-muted">
          <Clock className="h-4 w-4" />
          <span>{lessons.length} leson · ~{lessons.length * 5} minit</span>
        </div>
      </header>

      <section
        aria-label="Pwogre chemen an"
        className="mb-12 rounded-2xl border border-royal/10 bg-white/70 p-6"
      >
        <div className="mb-3 flex items-center justify-between text-sm">
          <span className="font-medium text-ink">Pwogre w</span>
          <span className="text-muted">
            {progress.completed.length} / {progress.total}
          </span>
        </div>
        <Progress value={progress.percent} />
        <div className="mt-5">
          <Button asChild>
            <Link
              href={lessons[0] ? `/atik/${lessons[0]!.slug}` : "#"}
            >
              {progress.percent > 0 ? "Kontinye" : "Kòmanse"}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
      </section>

      <ol className="space-y-3">
        {lessons.map((article, i) => {
          if (!article) return null;
          const done = progress.completed.includes(article.id);
          return (
            <li key={article.id}>
              <Link
                href={`/atik/${article.slug}`}
                className="group flex items-center gap-5 rounded-2xl border border-royal/10 bg-white/70 p-5 transition hover:border-royal/20"
              >
                <span
                  className={`grid h-10 w-10 shrink-0 place-items-center rounded-full font-display text-sm font-semibold ${
                    done
                      ? "bg-sage text-white"
                      : "bg-royal/8 text-royal"
                  }`}
                >
                  {done ? <CheckCircle2 className="h-5 w-5" /> : i + 1}
                </span>
                <div className="flex-1">
                  <h3 className="font-display text-base font-medium text-ink transition group-hover:text-royal">
                    {article.title_ht}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{article.excerpt_ht}</p>
                </div>
                <ArrowRight className="h-4 w-4 text-muted transition group-hover:translate-x-0.5 group-hover:text-royal" />
              </Link>
            </li>
          );
        })}
      </ol>

      {next && (
        <section className="mt-14 rounded-2xl border border-royal/10 bg-sand/50 p-8">
          <p className="mb-2 font-display text-xs font-semibold uppercase tracking-wider text-gold-600">
            Pwochèn etap
          </p>
          <h3 className="font-display text-xl text-ink">{next.title_ht}</h3>
          <p className="mt-2 text-sm text-muted">{next.description_ht}</p>
          <Button asChild variant="secondary" className="mt-5">
            <Link href={`/chemen/${next.slug}`}>Gade chemen an</Link>
          </Button>
        </section>
      )}
    </div>
  );
}
