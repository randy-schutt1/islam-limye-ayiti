import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";

/** Written by scripts/import-book.py. */
export type BookChapter = {
  id: string;
  slug: string;
  title: string;
  number: number | null;
  /** false = listed by title only; its text is not on the site yet. */
  ready: boolean;
};

export type BookPart = {
  number: number | null;
  title: string;
  image: string | null;
  chapters: BookChapter[];
};

export type Book = {
  slug: string;
  title: string;
  subtitle: string;
  cover_alt: string;
  /** Date the sheikh signed the book off. null = draft. */
  approved_on: string | null;
  parts: BookPart[];
};

const APPROVED_DIR = path.join(process.cwd(), "lib", "content", "liv");
// Filled by scripts/copy-drafts.mjs, which skips production builds.
const DRAFTS_DIR = path.join(process.cwd(), "public", "liv-bouyon");

async function readBooks(dir: string): Promise<Book[]> {
  const slugs = await fs.readdir(dir).catch(() => [] as string[]);
  return Promise.all(
    slugs.map(
      async (slug) =>
        JSON.parse(
          await fs.readFile(path.join(dir, slug, "book.json"), "utf8"),
        ) as Book,
    ),
  );
}

export async function getBooks(): Promise<Book[]> {
  const [approved, drafts] = await Promise.all([
    readBooks(APPROVED_DIR),
    process.env.VERCEL_ENV === "production" ? [] : readBooks(DRAFTS_DIR),
  ]);
  return [...approved, ...drafts];
}

export async function getBook(slug: string) {
  return (await getBooks()).find((b) => b.slug === slug);
}

export function bookImage(book: Book, name: string) {
  return book.approved_on
    ? `/liv-foto/${book.slug}/${name}`
    : `/liv-bouyon/${book.slug}/img/${name}`;
}

export async function getChapterHtml(book: Book, id: string) {
  const dir = book.approved_on ? APPROVED_DIR : DRAFTS_DIR;
  const file = path.join(dir, book.slug, "chapters", `${id}.json`);
  const { html } = JSON.parse(await fs.readFile(file, "utf8")) as {
    html: string;
  };
  return html.replaceAll("{{img}}/", bookImage(book, ""));
}
