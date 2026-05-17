import "server-only";
import { promises as fs } from "node:fs";
import path from "node:path";
import type { Article } from "./types";

const ARTICLES_DIR = path.join(process.cwd(), "lib", "content", "articles");

type CacheEntry = { mtimeMs: number; article: Article };
const cache = new Map<string, CacheEntry>();

async function ensureDir(): Promise<void> {
  await fs.mkdir(ARTICLES_DIR, { recursive: true });
}

function fileFor(slug: string): string {
  return path.join(ARTICLES_DIR, `${slug}.json`);
}

async function readFile(slug: string): Promise<Article | null> {
  const file = fileFor(slug);
  let stat;
  try {
    stat = await fs.stat(file);
  } catch {
    return null;
  }
  const cached = cache.get(slug);
  if (cached && cached.mtimeMs === stat.mtimeMs) return cached.article;
  const raw = await fs.readFile(file, "utf8");
  const article = JSON.parse(raw) as Article;
  cache.set(slug, { mtimeMs: stat.mtimeMs, article });
  return article;
}

export async function listArticles(): Promise<Article[]> {
  await ensureDir();
  const entries = await fs.readdir(ARTICLES_DIR);
  const slugs = entries
    .filter((name) => name.endsWith(".json"))
    .map((name) => name.replace(/\.json$/, ""));
  const articles = await Promise.all(slugs.map((slug) => readFile(slug)));
  return articles.filter((a): a is Article => a !== null);
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  return readFile(slug);
}

// Per-slug write queue so concurrent saves (e.g. autosave overlapping with an
// explicit Pibliye) can't interleave at the byte level. Each chain awaits the
// previous write for the same slug before its atomic rename.
const writeLocks = new Map<string, Promise<void>>();

async function atomicWrite(file: string, content: string): Promise<void> {
  // Random suffix avoids collisions if a stale .tmp survives a crash.
  const tmp = `${file}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  await fs.writeFile(tmp, content, "utf8");
  await fs.rename(tmp, file);
}

export async function writeArticle(article: Article): Promise<void> {
  await ensureDir();
  const file = fileFor(article.slug);
  const payload = JSON.stringify(article, null, 2) + "\n";
  const previous = writeLocks.get(article.slug) ?? Promise.resolve();
  const next = previous
    .catch(() => {})
    .then(() => atomicWrite(file, payload))
    .finally(() => {
      if (writeLocks.get(article.slug) === next) writeLocks.delete(article.slug);
      cache.delete(article.slug);
    });
  writeLocks.set(article.slug, next);
  return next;
}

export async function deleteArticle(slug: string): Promise<void> {
  await fs.unlink(fileFor(slug)).catch(() => {});
  cache.delete(slug);
}
