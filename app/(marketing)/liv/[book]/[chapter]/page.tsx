import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, List } from "lucide-react";
import { ReadingProgress } from "@/components/article/reading-progress";
import { BookShell } from "@/components/book/book-shell";
import { ChapterBody, ChapterDone } from "@/components/book/marks";
import {
  getBook,
  getBooks,
  getChapterHtml,
  type Book,
} from "@/lib/content/books-store";
import { buildMetadata } from "@/lib/seo";

export const dynamicParams = false;

type Props = { params: Promise<{ book: string; chapter: string }> };

const readyChapters = (book: Book) =>
  book.parts.flatMap((part) =>
    part.chapters.filter((c) => c.ready).map((c) => ({ ...c, part })),
  );

export async function generateStaticParams() {
  return (await getBooks()).flatMap((book) =>
    readyChapters(book).map((c) => ({ book: book.slug, chapter: c.slug })),
  );
}

async function load({ params }: Props) {
  const { book: bookSlug, chapter: slug } = await params;
  const book = await getBook(bookSlug);
  if (!book) return null;
  const chapters = readyChapters(book);
  const at = chapters.findIndex((c) => c.slug === slug);
  if (at < 0) return null;
  return {
    book,
    chapter: chapters[at],
    previous: chapters[at - 1],
    next: chapters[at + 1],
  };
}

export async function generateMetadata(props: Props) {
  const found = await load(props);
  if (!found) return {};
  const { book, chapter } = found;
  return buildMetadata({
    title: `${chapter.title} · ${book.title}`,
    description: `${chapter.title}: yon chapit nan liv «${book.title}», an kreyòl ayisyen.`,
    path: `/liv/${book.slug}/${chapter.slug}`,
  });
}

export default async function ChapterPage(props: Props) {
  const found = await load(props);
  if (!found) notFound();
  const { book, chapter, previous, next } = found;
  const html = await getChapterHtml(book, chapter.id);
  const base = `/liv/${book.slug}`;
  const card =
    "flex min-h-16 items-center gap-3 rounded-lg border border-royal/15 bg-white px-5 py-3 font-semibold leading-snug text-royal transition hover:border-royal/40";

  return (
    <BookShell draft={!book.approved_on}>
      <ReadingProgress />
      <article className="mx-auto max-w-3xl px-6 py-10 md:py-14">
        <Link
          href={base}
          className="mb-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-royal hover:underline"
        >
          <List className="h-4 w-4" aria-hidden />
          {book.title}: tout chapit yo
        </Link>
        <header className="mb-7">
          <p className="mb-2 font-display text-xs font-semibold uppercase tracking-wider text-crimson-700">
            {chapter.part.number
              ? `Pati ${chapter.part.number}. ${chapter.part.title}`
              : chapter.part.title}
          </p>
          <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-royal-900 md:text-4xl">
            {chapter.number && (
              <span className="text-gold-600">{chapter.number}. </span>
            )}
            {chapter.title}
          </h1>
        </header>
        <ChapterBody book={book.slug} html={html} />
        <ChapterDone book={book.slug} id={chapter.id} />
        {(previous || next) && (
          <nav aria-label="Lòt chapit" className="mt-5 grid gap-4 sm:grid-cols-2">
            {previous && (
              <Link href={`${base}/${previous.slug}`} className={card}>
                <ArrowLeft className="h-4 w-4 shrink-0" aria-hidden />
                <span>
                  <span className="block text-xs font-medium text-muted">Anvan</span>
                  {previous.title}
                </span>
              </Link>
            )}
            {next && (
              <Link
                href={`${base}/${next.slug}`}
                className={`${card} justify-end text-right sm:col-start-2`}
              >
                <span>
                  <span className="block text-xs font-medium text-muted">Apre</span>
                  {next.title}
                </span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden />
              </Link>
            )}
          </nav>
        )}
      </article>
    </BookShell>
  );
}
