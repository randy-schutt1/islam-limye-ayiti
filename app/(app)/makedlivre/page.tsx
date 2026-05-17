import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Makedlivre",
  path: "/makedlivre",
});

export default function BookmarksPage() {
  return (
    <div className="mx-auto max-w-4xl px-6 py-12 md:py-16">
      <header className="mb-10">
        <h1 className="font-display text-3xl tracking-tight text-ink md:text-4xl">
          Atik ou sere.
        </h1>
        <p className="mt-2 text-muted">
          Lè w klike sou bouton sere a sou yon atik, l&apos;ap parèt isit la.
        </p>
      </header>

      <div className="rounded-2xl border border-dashed border-royal/15 bg-cream p-10 text-center">
        <p className="font-display text-lg text-ink">Pa gen anyen ankò.</p>
        <p className="mt-2 text-sm text-muted">
          Kòmanse pa eksplore atik yo, e sere sa ki touche w.
        </p>
        <Button asChild variant="secondary" className="mt-6">
          <Link href="/atik">Eksplore atik yo</Link>
        </Button>
      </div>
    </div>
  );
}
