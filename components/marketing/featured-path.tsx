import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { getLearningPaths, getPathProgress } from "@/lib/content";

export async function FeaturedPath({ userId }: { userId: string | null }) {
  const paths = await getLearningPaths();
  const featured = paths[0];
  if (!featured) return null;
  const progress = await getPathProgress(userId, featured.slug);

  return (
    <section
      aria-labelledby="featured-path-title"
      className="bg-cream"
    >
      <div className="mx-auto max-w-6xl px-6 pb-20 md:pb-24">
        <article className="relative overflow-hidden rounded-3xl border border-royal/10 bg-gradient-to-br from-royal via-royal-700 to-royal-900 p-10 text-white shadow-soft md:p-14">
          <span
            aria-hidden
            className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full bg-gold/15 blur-3xl"
          />
          <p className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-white/80">
            <Sparkles className="h-3.5 w-3.5 text-gold" /> Chemen rekòmande
          </p>
          <h2
            id="featured-path-title"
            className="font-display text-3xl tracking-tight md:text-4xl"
          >
            {featured.title_ht}
          </h2>
          <p className="mt-3 max-w-xl text-white/80">
            {featured.description_ht}
          </p>

          <div className="mt-8 max-w-md">
            <div className="mb-2 flex justify-between text-xs text-white/70">
              <span>Pwogre w</span>
              <span>
                {progress.completed.length} / {progress.total}
              </span>
            </div>
            <Progress
              value={progress.percent}
              className="bg-white/15 [&>div]:bg-gold"
            />
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button asChild size="lg" variant="secondary">
              <Link href={`/chemen/${featured.slug}`}>
                {progress.percent > 0 ? "Kontinye" : "Kòmanse chemen an"}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
            <Button asChild variant="ghost" className="text-white hover:bg-white/10">
              <Link href="/chemen">Tout chemen yo</Link>
            </Button>
          </div>
        </article>
      </div>
    </section>
  );
}
