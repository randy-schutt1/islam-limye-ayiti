import Link from "next/link";
import { getCategories, getFaqItems } from "@/lib/content";
import { FaqList } from "@/components/marketing/faq-list";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { BookOpen, Download, Sparkles } from "lucide-react";

export const metadata = buildMetadata({
  title: "Resous",
  description: "Kesyon-repons, glosè, ak materyèl pou aprann pi lwen.",
  path: "/resous",
});

export default async function ResousPage() {
  const [faqs, categories] = await Promise.all([
    getFaqItems(),
    getCategories(),
  ]);

  return (
    <>
      <section className="border-b border-royal/10 bg-cream">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
            Resous
          </p>
          <h1 className="font-display text-4xl tracking-tight text-ink md:text-5xl">
            Tout sa w bezwen pou kontinye aprann.
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted">
            Kesyon ki tande pi souvan, glosè kreyòl–arab, ak materyèl ou ka
            telechaje.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <h2 className="font-display text-2xl tracking-tight text-ink md:text-3xl">
            Kesyon ki tande pi souvan
          </h2>
          <Link
            href="/kesyon"
            className="text-sm text-royal hover:underline"
          >
            Paj konplè →
          </Link>
        </div>
        <FaqList faqs={faqs} categories={categories} />
      </section>

      <section className="bg-sand/40">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-royal/10 bg-white p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-royal/8 text-royal">
                <BookOpen className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl text-ink">
                Vokabilè islamik ayisyen
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Yon glosè pawòl arab ki ekri an kreyòl — tankou
                <em> Salat</em>, <em>Zakat</em>, <em>Shahada</em> — ak yon ti
                eksplikasyon pou chak.
              </p>
              <Button asChild variant="secondary" className="mt-5" disabled>
                <span>
                  <Sparkles className="h-4 w-4" />
                  Vini byento
                </span>
              </Button>
            </article>

            <article className="rounded-2xl border border-royal/10 bg-white p-7">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-gold/15 text-gold-600">
                <Download className="h-5 w-5" />
              </span>
              <h3 className="font-display text-xl text-ink">
                Telechaje pou pataje
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Bwochi kout an PDF, ak ti gid pou debitan. Ou ka pataje yo ak
                fanmi ou san koneksyon entènèt.
              </p>
              <Button asChild variant="secondary" className="mt-5" disabled>
                <span>
                  <Sparkles className="h-4 w-4" />
                  Vini byento
                </span>
              </Button>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
