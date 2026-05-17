import { seedCategories } from "./seed-categories";
import { seedArticles } from "./seed-articles";
import { seedPaths } from "./seed-paths";
import { seedFaq } from "./seed-faq";
import {
  listArticles as listArticleFiles,
  getArticleBySlug as getArticleFileBySlug,
} from "./articles-store";
import type { Article, Category, FaqItem, LearningPath } from "./types";

/**
 * When Supabase env vars are missing we serve content from per-slug JSON files
 * at lib/content/articles/<slug>.json so the admin editor can write back to
 * disk in local-only mode. Categories, paths, and FAQ still come from seed
 * modules until they get their own editor surfaces.
 */
export const isSupabaseConfigured = Boolean(
  process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
);

async function loadArticles(): Promise<Article[]> {
  const fromDisk = await listArticleFiles();
  if (fromDisk.length > 0) return fromDisk;
  return seedArticles;
}

export async function getCategories(): Promise<Category[]> {
  return [...seedCategories].sort((a, b) => a.sort_order - b.sort_order);
}

export async function getCategoryBySlug(
  slug: string,
): Promise<Category | null> {
  return seedCategories.find((c) => c.slug === slug) ?? null;
}

export async function getArticles(opts?: {
  limit?: number;
  status?: Article["status"];
}): Promise<Article[]> {
  let list = await loadArticles();
  if (opts?.status) list = list.filter((a) => a.status === opts.status);
  else list = list.filter((a) => a.status === "published");
  list.sort(
    (a, b) =>
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
  );
  if (opts?.limit) list = list.slice(0, opts.limit);
  return list;
}

export async function getAllArticles(): Promise<Article[]> {
  const list = await loadArticles();
  return list.sort(
    (a, b) =>
      new Date(b.published_at).getTime() - new Date(a.published_at).getTime(),
  );
}

export async function getArticleBySlug(slug: string): Promise<Article | null> {
  const article = await getArticleFileBySlug(slug);
  if (article && article.status === "published") return article;
  if (article) return null;
  return (
    seedArticles.find((a) => a.slug === slug && a.status === "published") ??
    null
  );
}

export async function getArticleBySlugAnyStatus(
  slug: string,
): Promise<Article | null> {
  const article = await getArticleFileBySlug(slug);
  if (article) return article;
  return seedArticles.find((a) => a.slug === slug) ?? null;
}

export async function getArticlesByCategory(
  categorySlug: string,
): Promise<Article[]> {
  const list = await loadArticles();
  return list.filter(
    (a) => a.category_slug === categorySlug && a.status === "published",
  );
}

export async function getLearningPaths(): Promise<LearningPath[]> {
  return [...seedPaths].sort((a, b) => a.sort_order - b.sort_order);
}

export async function getPathBySlug(slug: string): Promise<LearningPath | null> {
  return seedPaths.find((p) => p.slug === slug) ?? null;
}

export async function getFaqItems(opts?: {
  categorySlug?: string;
  featuredOnly?: boolean;
}): Promise<FaqItem[]> {
  let list = [...seedFaq];
  if (opts?.categorySlug)
    list = list.filter((f) => f.category_slug === opts.categorySlug);
  if (opts?.featuredOnly) list = list.filter((f) => f.is_featured);
  list.sort((a, b) => a.sort_order - b.sort_order);
  return list;
}

export async function getPathProgress(
  _userId: string | null,
  pathSlug: string,
): Promise<{ completed: string[]; total: number; percent: number }> {
  const path = await getPathBySlug(pathSlug);
  const total = path?.lesson_slugs.length ?? 0;
  return { completed: [], total, percent: 0 };
}
