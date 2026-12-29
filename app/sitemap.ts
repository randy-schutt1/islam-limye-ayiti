import type { MetadataRoute } from "next";
import { getArticles, getLearningPaths } from "@/lib/content";
import { getBooks } from "@/lib/content/books-store";
import { SITE_URL } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = SITE_URL;
  const [articles, paths, books] = await Promise.all([
    getArticles(),
    getLearningPaths(),
    getBooks(),
  ]);

  const staticRoutes: MetadataRoute.Sitemap = [
    "",
    "/aprann",
    "/resous",
    "/sou-nou",
    "/kontakte-nou",
    "/kisa-izlam-ye",
    "/atik",
    "/chemen",
    "/kesyon",
    "/poze-kesyon",
  ].map((p) => ({
    url: `${base}${p}`,
    lastModified: new Date(),
    changeFrequency: "weekly",
    priority: p === "" ? 1 : 0.7,
  }));

  const articleRoutes: MetadataRoute.Sitemap = articles.map((a) => ({
    url: `${base}/atik/${a.slug}`,
    lastModified: new Date(a.published_at),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const pathRoutes: MetadataRoute.Sitemap = paths.map((p) => ({
    url: `${base}/chemen/${p.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const bookRoutes: MetadataRoute.Sitemap = books
    .filter((b) => b.approved_on)
    .flatMap((b) => [
      `/liv/${b.slug}`,
      ...b.parts.flatMap((p) =>
        p.chapters.filter((c) => c.ready).map((c) => `/liv/${b.slug}/${c.slug}`),
      ),
    ])
    .map((url) => ({
      url: `${base}${url}`,
      changeFrequency: "monthly",
      priority: 0.6,
    }));

  return [...staticRoutes, ...articleRoutes, ...pathRoutes, ...bookRoutes];
}
