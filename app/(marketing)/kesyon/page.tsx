import Link from "next/link";
import { getCategories, getFaqItems } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { FaqList } from "@/components/marketing/faq-list";
import { Button } from "@/components/ui/button";

export const metadata = buildMetadata({
  title: "Kesyon ak repons",
  description: "Repons onèt ak kalm sou kesyon pi komen sou Izlam.",
  path: "/kesyon",
});

export default async function FaqPage() {
  const [faqs, categories] = await Promise.all([
    getFaqItems(),
    getCategories(),
  ]);

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <header className="mb-12 max-w-2xl">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          Kesyon
        </p>
        <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
          Kesyon ki tande pi souvan.
        </h1>
        <p className="mt-4 text-lg text-muted">
          Si w pa wè kesyon w isit la, ou ka poze l anonim. N&apos;ap reponn ak
          respè.
        </p>
      </header>

      <FaqList faqs={faqs} categories={categories} />

      <div className="mt-16 rounded-2xl border border-royal/10 bg-sand/60 p-8 text-center">
        <p className="font-display text-lg text-ink">
          Ou gen yon kesyon ki pa la?
        </p>
        <p className="mt-2 text-sm text-muted">Poze l anonim — n&apos;ap reponn.</p>
        <Button asChild className="mt-6">
          <Link href="/poze-kesyon">Poze yon kesyon</Link>
        </Button>
      </div>
    </div>
  );
}
