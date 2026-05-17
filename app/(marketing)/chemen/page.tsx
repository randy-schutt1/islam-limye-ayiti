import Link from "next/link";
import { ArrowRight, Users } from "lucide-react";
import { getLearningPaths } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Chemen",
  description: "Chemen aprantisaj — pa pa, pou chak kalite vizitè.",
  path: "/chemen",
});

export default async function PathsIndex() {
  const paths = await getLearningPaths();
  return (
    <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          Chemen
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Aprann pa pa.
        </h1>
        <p className="mt-4 text-lg text-muted">
          Chwazi chemen ki koresponn ak kote w ye. Pa gen lòd obligatwa — sèl
          objektif: konprann ak kè poze.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {paths.map((p, i) => (
          <Link
            key={p.id}
            href={`/chemen/${p.slug}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-royal/10 bg-white/70 p-7 shadow-soft transition hover:-translate-y-0.5 hover:border-royal/20"
          >
            <span className="absolute right-5 top-5 font-display text-xs font-semibold tracking-wider text-gold-600">
              {String(i + 1).padStart(2, "0")}
            </span>
            <Badge variant="muted" className="self-start">
              <Users className="mr-1 h-3 w-3" /> {p.audience}
            </Badge>
            <h2 className="mt-5 font-display text-xl font-semibold text-ink">
              {p.title_ht}
            </h2>
            <p className="mt-2 line-clamp-3 text-sm text-muted">
              {p.description_ht}
            </p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-royal">
              {p.lesson_slugs.length} leson
              <ArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
