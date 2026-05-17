import Link from "next/link";
import { getLearningPaths } from "@/lib/content";
import { Progress } from "@/components/ui/progress";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Pwogre w",
  path: "/pwogre",
});

export default async function ProgressPage() {
  const paths = await getLearningPaths();
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
          Pwogre w nan chak chemen.
        </h1>
        <p className="mt-2 text-muted">
          Pwogresyon w sere yon kote sèlman ou ka wè.
        </p>
      </header>

      <div className="space-y-5">
        {paths.map((p) => (
          <Link
            key={p.id}
            href={`/chemen/${p.slug}`}
            className="block rounded-2xl border border-royal/10 bg-white/70 p-6 transition hover:border-royal/20"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h2 className="font-display text-lg text-ink">{p.title_ht}</h2>
              <span className="text-xs text-muted">
                0 / {p.lesson_slugs.length}
              </span>
            </div>
            <Progress value={0} />
          </Link>
        ))}
      </div>
    </div>
  );
}
