import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { BookShell } from "@/components/book/book-shell";
import { DoneTick } from "@/components/book/marks";
import { Button } from "@/components/ui/button";
import { bookImage, getBook, getBooks } from "@/lib/content/books-store";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Props = { params: Promise<{ book: string }> };

export async function generateStaticParams() {
  return (await getBooks()).map((b) => ({ book: b.slug }));
}

export async function generateMetadata({ params }: Props) {
  const book = await getBook((await params).book);
  if (!book) return {};
  return buildMetadata({
    title: book.title,
    description: `${book.subtitle}, an kreyòl ayisyen.`,
    path: `/liv/${book.slug}`,
  });
}

export default async function BookPage({ params }: Props) {
  const book = await getBook((await params).book);
  if (!book) notFound();
  const chapters = book.parts.flatMap((p) => p.chapters);
  const first =
    chapters.find((c) => c.ready && c.number) ?? chapters.find((c) => c.ready);

  return (
    <BookShell draft={!book.approved_on}>
      <section className="border-b border-royal/10 bg-cream">
        <div className="mx-auto grid max-w-6xl items-center gap-8 px-6 py-12 md:grid-cols-2 md:gap-12 md:py-16">
          <div>
            <p className="mb-3 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
              Liv
            </p>
            <h1 className="font-display text-4xl font-extrabold tracking-tight text-royal-900 md:text-5xl">
              {book.title}
            </h1>
            <p className="mt-4 max-w-xl text-lg text-muted">{book.subtitle}</p>
            {first && (
              <Button asChild className="mt-7">
                <Link href={`/liv/${book.slug}/${first.slug}`}>
                  Kòmanse li
                  <ArrowRight className="h-4 w-4" aria-hidden />
                </Link>
              </Button>
            )}
          </div>
          <Image
            src={bookImage(book, "cover.jpg")}
            alt={book.cover_alt}
            width={901}
            height={722}
            priority
            unoptimized
            className="h-auto w-full rounded-lg"
          />
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 py-14 md:py-16">
        <h2 className="sr-only">Chapit yo</h2>
        <div className="gap-6 md:columns-2 lg:columns-3">
          {book.parts.map((part) => (
            <section
              key={part.title}
              className="mb-6 break-inside-avoid overflow-hidden rounded-lg border border-royal/10 bg-white shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]"
            >
              {part.image && (
                <Image
                  src={bookImage(book, part.image)}
                  alt=""
                  width={900}
                  height={1350}
                  unoptimized
                  className="aspect-video w-full object-cover object-[center_60%]"
                />
              )}
              <h3 className="px-5 pb-3 pt-5 font-display text-xl font-extrabold text-royal-900">
                {part.number && (
                  <span className="mb-1 block text-xs font-semibold uppercase tracking-wider text-crimson-700">
                    Pati {part.number}
                  </span>
                )}
                {part.title}
              </h3>
              <ol className="pb-3">
                {part.chapters.map((c) => {
                  const row =
                    "flex min-h-11 items-center gap-3 border-t border-royal/10 px-5 py-2 leading-snug";
                  const label = (
                    <>
                      {c.number && (
                        <span className="w-6 shrink-0 text-right font-display text-sm font-bold text-gold-600">
                          {c.number}
                        </span>
                      )}
                      <span className="flex-1">{c.title}</span>
                    </>
                  );
                  return (
                    <li key={c.id}>
                      {c.ready ? (
                        <Link
                          href={`/liv/${book.slug}/${c.slug}`}
                          className={`${row} font-semibold text-royal transition hover:bg-royal-50`}
                        >
                          {label}
                          <DoneTick book={book.slug} id={c.id} />
                        </Link>
                      ) : (
                        <span className={`${row} text-muted`}>
                          {label}
                          <span className="shrink-0 text-xs">Byento</span>
                        </span>
                      )}
                    </li>
                  );
                })}
              </ol>
            </section>
          ))}
        </div>
      </div>
    </BookShell>
  );
}
