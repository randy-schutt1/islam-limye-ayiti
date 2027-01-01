import Link from "next/link";
import { getCategories, getFaqItems } from "@/lib/content";
import { getPamphlets } from "@/lib/content/pamphlets-store";
import { getBooks } from "@/lib/content/books-store";
import { BookBanner } from "@/components/book/book-banner";
import { FaqList } from "@/components/marketing/faq-list";
import { PamphletDownloads } from "@/components/marketing/pamphlet-downloads";
import { Button } from "@/components/ui/button";
import { buildMetadata } from "@/lib/seo";
import { NewsletterForm } from "@/components/forms/newsletter-form";
import {
  BookOpen,
  Download,
  ExternalLink,
  Mail,
  MapPin,
  PlayCircle,
  Search,
  Sparkles,
} from "lucide-react";

export const metadata = buildMetadata({
  title: "Resous",
  description: "Kesyon-repons, glosè, ak materyèl pou aprann pi lwen.",
  path: "/resous",
});

export default async function ResousPage() {
  const [faqs, categories, pamphlets, books] = await Promise.all([
    getFaqItems(),
    getCategories(),
    getPamphlets(),
    getBooks(),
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

      {books.map((book) => (
        <BookBanner key={book.slug} book={book} />
      ))}
      {pamphlets.length > 0 && <PamphletDownloads pamphlets={pamphlets} />}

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
            <article className="rounded-lg border border-royal/10 bg-white p-7 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)] md:col-span-2">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-crimson/10 text-crimson">
                <Mail className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-display text-2xl font-extrabold text-royal-900">
                Resevwa nouvèl ak evènman kominote a
              </h3>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
                Antre imèl ou pou nou ka voye nouvo atik, klas, evènman,
                resous pou pataje, ak opòtinite pou konekte ak lòt Ayisyen k
                ap aprann sou Izlam.
              </p>
              <div className="mt-6">
                <NewsletterForm />
              </div>
            </article>

            <article className="rounded-lg border border-royal/10 bg-white p-7 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-royal/8 text-royal">
                <MapPin className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-display text-xl font-extrabold text-royal-900">
                Jwenn yon moske toupre ou
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Antre adrès ou sou Google Maps pou jwenn moske ki pi pre w.
                Lè sa posib, rele moske a pou konfime lè lapriyè, klas, ak
                sèvis pou nouvo vizitè.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Button asChild>
                  <a
                    href="https://www.google.com/maps/search/mosque+near+me"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <Search className="h-4 w-4" aria-hidden />
                    Chèche toupre mwen
                  </a>
                </Button>
                <Button asChild variant="secondary">
                  <a
                    href="https://www.google.com/maps/search/masjid+near+me"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <ExternalLink className="h-4 w-4" aria-hidden />
                    Louvri Maps
                  </a>
                </Button>
              </div>
            </article>

            <article className="rounded-lg border border-royal/10 bg-white p-7 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]">
              <span className="mb-4 inline-flex h-11 w-11 items-center justify-center rounded-md bg-crimson/10 text-crimson">
                <PlayCircle className="h-5 w-5" aria-hidden />
              </span>
              <h3 className="font-display text-xl font-extrabold text-royal-900">
                Videyo pou aprann pi fasil
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Kòmanse ak videyo kout sou fondasyon Izlam, Shahada, lapriyè,
                ak kesyon moun poze souvan. Ekip la ka ajoute lis videyo
                kreyòl espesyal lè yo verifye sous yo.
              </p>
              <div className="mt-5 grid gap-3">
                <a
                  href="https://www.youtube.com/results?search_query=what+is+islam+for+beginners"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-md border border-royal/10 px-4 py-3 text-sm font-extrabold text-royal-900 transition hover:border-royal/30 hover:text-royal"
                >
                  Kisa Izlam ye? <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/results?search_query=how+to+pray+salah+for+beginners"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-md border border-royal/10 px-4 py-3 text-sm font-extrabold text-royal-900 transition hover:border-royal/30 hover:text-royal"
                >
                  Kijan pou aprann salat <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href="https://www.youtube.com/results?search_query=islam+in+haitian+creole"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-between gap-3 rounded-md border border-royal/10 px-4 py-3 text-sm font-extrabold text-royal-900 transition hover:border-royal/30 hover:text-royal"
                >
                  Chèche videyo an kreyòl <ExternalLink className="h-4 w-4" />
                </a>
              </div>
            </article>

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
              <Button asChild variant="secondary" className="mt-5">
                <Link href="/poze-kesyon">
                  <Sparkles className="h-4 w-4" />
                  Mande glosè a
                </Link>
              </Button>
            </article>

            {pamphlets.length === 0 && (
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
                <Button asChild variant="secondary" className="mt-5">
                  <Link href="/poze-kesyon">
                    <Sparkles className="h-4 w-4" />
                    Mande pake PDF la
                  </Link>
                </Button>
              </article>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
