import Link from "next/link";
import { getArticleBySlug, getFaqItems, getLearningPaths } from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { ArticleBody } from "@/components/article/article-body";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";

export const metadata = buildMetadata({
  title: "Kisa Izlam ye?",
  description:
    "Yon entwodiksyon kalm ak klè sou sa Izlam reyèlman ye — pou Ayisyen ki kirye.",
  path: "/kisa-izlam-ye",
});

export default async function KisaIzlamYePage() {
  const article = await getArticleBySlug("kisa-izlam-ye");
  const [paths, faqs] = await Promise.all([
    getLearningPaths(),
    getFaqItems({ featuredOnly: true }),
  ]);
  const body = article ? (await renderMarkdown(article.body_ht)).html : "";
  const debitan = paths.find((p) => p.slug === "chemen-debitan");

  return (
    <div className="mx-auto max-w-4xl px-6 py-20 md:py-28">
      <header className="mb-12">
        <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-gold-600">
          Entwodiksyon
        </p>
        <h1 className="font-display text-4xl leading-[1.05] tracking-tight text-ink md:text-6xl">
          Kisa Izlam ye?
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-muted">
          Pa gen presyon. Pa gen jijman. Pran tan w pou li, pou poze kesyon, e
          pou reflechi.
        </p>
      </header>

      {body && <ArticleBody html={body} />}

      {debitan && (
        <section className="mt-16 rounded-3xl border border-royal/10 bg-gradient-to-br from-royal-50 via-cream to-sand p-10">
          <p className="mb-2 font-display text-xs font-semibold uppercase tracking-wider text-gold-600">
            Pwochèn etap
          </p>
          <h2 className="font-display text-2xl text-ink md:text-3xl">
            Swiv Chemen Debitan an.
          </h2>
          <p className="mt-3 max-w-xl text-muted">
            Sis ti leson kout. Yo kòmanse kote ou ye, e mennen w yon pa pi
            pre verite a.
          </p>
          <Button asChild className="mt-6">
            <Link href={`/chemen/${debitan.slug}`}>
              Kòmanse chemen an
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </section>
      )}

      <section aria-labelledby="kesyon-popilè" className="mt-16">
        <h2 id="kesyon-popilè" className="font-display text-2xl text-ink md:text-3xl">
          Kesyon ki tande pi souvan.
        </h2>
        <ul className="mt-6 space-y-4">
          {faqs.slice(0, 5).map((f) => (
            <li
              key={f.id}
              className="rounded-2xl border border-royal/10 bg-white/70 p-5"
            >
              <p className="font-display text-base font-medium text-ink">
                {f.question_ht}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {f.answer_ht}
              </p>
            </li>
          ))}
        </ul>
        <div className="mt-8 text-center">
          <Button asChild variant="secondary">
            <Link href="/kesyon">Tout kesyon yo</Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
