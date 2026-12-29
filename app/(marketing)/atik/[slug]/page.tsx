import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Clock, Share2 } from "lucide-react";
import {
  getArticleBySlug,
  getArticles,
  getCategoryBySlug,
  getFaqItems,
} from "@/lib/content";
import { renderMarkdown } from "@/lib/markdown";
import { buildMetadata } from "@/lib/seo";
import { ReadingProgress } from "@/components/article/reading-progress";
import { ArticleBody } from "@/components/article/article-body";
import { BookmarkButton } from "@/components/article/bookmark-button";
import { TableOfContents } from "@/components/article/table-of-contents";
import { ArticleAside } from "@/components/article/article-aside";
import { getCurrentUserId } from "@/lib/auth";
import { getArticleCoverImage } from "@/lib/image-assets";
import { formatDateHt } from "@/lib/date";
import { SITE } from "@/lib/seo";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return buildMetadata({ title: "Atik" });
  return buildMetadata({
    title: article.title_ht,
    description: article.excerpt_ht,
    path: `/atik/${article.slug}`,
    type: "article",
  });
}

export async function generateStaticParams() {
  const articles = await getArticles();
  return articles.map((a) => ({ slug: a.slug }));
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [{ html, headings }, category, allArticles, faqs, userId] =
    await Promise.all([
      renderMarkdown(article.body_ht),
      getCategoryBySlug(article.category_slug),
      getArticles({ limit: 12 }),
      getFaqItems({ categorySlug: article.category_slug }),
      getCurrentUserId(),
    ]);

  const related = allArticles.filter((a) => a.id !== article.id).slice(0, 3);
  const coverImage = article.cover_image_url
    ? { src: article.cover_image_url, alt: article.title_ht }
    : getArticleCoverImage(article.slug, article.category_slug);
  const date = formatDateHt(article.updated_at ?? article.published_at);
  const articleUrl = `${SITE.url}/atik/${article.slug}`;
  const shareText = `${article.title_ht} — ${articleUrl}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title_ht,
    description: article.excerpt_ht,
    datePublished: article.published_at,
    dateModified: article.updated_at ?? article.published_at,
    mainEntityOfPage: articleUrl,
    image: new URL(coverImage.src, SITE.url).toString(),
    inLanguage: "ht",
    author: { "@type": "Organization", name: "Islam Limyè Ayiti" },
  };

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="border-b border-royal/10 bg-white">
        <nav
          aria-label="Fil Ariadne"
          className="mx-auto max-w-[1240px] px-6 py-4 text-sm font-semibold text-royal-900/70 lg:px-9"
        >
          <ol className="flex flex-wrap items-center gap-3">
            <li>
              <Link href="/" className="hover:text-royal">
                Akèy
              </Link>
            </li>
            <li aria-hidden>/</li>
            <li>
              <Link href="/aprann" className="hover:text-royal">
                Aprann
              </Link>
            </li>
            {category && (
              <>
                <li aria-hidden>/</li>
                <li className="font-medium text-ink">{category.title_ht}</li>
              </>
            )}
          </ol>
        </nav>
      </div>

      <div className="mx-auto max-w-[1240px] px-6 py-8 md:py-10 lg:px-9">
        <div className="grid gap-9 lg:grid-cols-[204px_minmax(0,1fr)_340px]">
          <aside className="hidden lg:block">
            <div className="sticky top-24">
              <div className="overflow-hidden rounded-lg border border-royal/10 bg-white shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]">
                <div className="bg-royal px-5 py-3 font-display text-sm font-extrabold text-white">
                  Nan atik sa a
                </div>
                <div className="p-4">
                  <TableOfContents headings={headings} />
                </div>
              </div>
              <div className="mt-6 rounded-lg border border-royal/10 bg-white p-5 shadow-[0_10px_26px_-24px_rgba(11,46,138,0.5)]">
                <h2 className="font-display text-sm font-extrabold text-royal-900">
                  Pataje atik sa a
                </h2>
                <div className="mt-4 flex gap-3">
                  {[
                    {
                      label: "f",
                      href: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`,
                      name: "Pataje sou Facebook",
                    },
                    {
                      label: "w",
                      href: `https://wa.me/?text=${encodeURIComponent(shareText)}`,
                      name: "Pataje sou WhatsApp",
                    },
                    {
                      label: "x",
                      href: `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}`,
                      name: "Pataje sou X",
                    },
                    {
                      label: "↗",
                      href: articleUrl,
                      name: "Louvri lyen atik la",
                    },
                  ].map((item) => (
                    <a
                      key={item.name}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={item.name}
                      className="grid h-9 w-9 place-items-center rounded-full bg-royal text-sm font-extrabold text-white"
                    >
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <article className="min-w-0">
            <header className="mb-8">
              <h1 className="font-display text-4xl font-extrabold leading-[1.08] tracking-normal text-royal-900 md:text-5xl">
                {article.kind === "blog"
                  ? article.title_ht
                  : (category?.title_ht ?? article.title_ht)}
              </h1>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-semibold text-royal-900/65">
                <span>Mizajou: {date}</span>
                <span aria-hidden>·</span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-4 w-4" /> Tan lekti: {article.reading_time_min} minit
                </span>
              </div>
            </header>

            <div className="relative mb-8 aspect-[5/2] w-full overflow-hidden rounded-lg ring-1 ring-royal/10">
              <Image
                src={coverImage.src}
                alt={coverImage.alt}
                fill
                priority
                sizes="(min-width: 1024px) 620px, 100vw"
                className="object-cover"
              />
            </div>

            <ArticleBody html={html} />

            {article.sources && article.sources.length > 0 && (
              <section aria-labelledby="sous" className="mt-10">
                <h2
                  id="sous"
                  className="font-display text-lg font-extrabold text-royal-900"
                >
                  Sous
                </h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink/80">
                  {article.sources.map((source) => (
                    <li key={source.url ?? source.title}>
                      {source.url ? (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noreferrer"
                          className="text-royal hover:underline"
                        >
                          {source.title}
                        </a>
                      ) : (
                        source.title
                      )}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-royal/10 pt-6">
              <BookmarkButton
                articleId={article.id}
                isAuthed={Boolean(userId)}
              />
              <a
                href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted hover:text-royal"
              >
                <Share2 className="h-4 w-4" /> Pataje
              </a>
            </div>
          </article>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <ArticleAside faqs={faqs} related={related} />
          </div>
        </div>
      </div>
    </>
  );
}
