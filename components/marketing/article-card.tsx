import Link from "next/link";
import Image from "next/image";
import { Clock } from "lucide-react";
import type { Article } from "@/lib/content/types";
import { Badge } from "@/components/ui/badge";
import { formatDateHt } from "@/lib/date";
import { getArticleCardImage } from "@/lib/image-assets";

export function ArticleCard({ article, categoryTitle }: { article: Article; categoryTitle?: string }) {
  const date = formatDateHt(article.published_at);
  const image = article.cover_image_url
    ? { src: article.cover_image_url, alt: article.title_ht }
    : getArticleCardImage(article.slug, article.category_slug);

  return (
    <Link
      href={`/atik/${article.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-royal/10 bg-white/70 shadow-soft transition-all hover:-translate-y-0.5 hover:border-royal/20"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-sand">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="(min-width: 1024px) 360px, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.015]"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-6">
        {categoryTitle && (
          <Badge variant="outline" className="self-start">
            {categoryTitle}
          </Badge>
        )}
        <h3 className="font-display text-lg font-semibold leading-snug text-ink transition-colors group-hover:text-royal">
          {article.title_ht}
        </h3>
        <p className="line-clamp-2 text-sm text-muted">{article.excerpt_ht}</p>
        <div className="mt-auto flex items-center gap-3 text-xs text-muted">
          <span>{date}</span>
          <span aria-hidden>·</span>
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3 w-3" /> {article.reading_time_min} min
          </span>
        </div>
      </div>
    </Link>
  );
}
