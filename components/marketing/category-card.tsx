import Link from "next/link";
import type { Category } from "@/lib/content/types";
import { cn } from "@/lib/utils";
import { CategoryImage } from "./category-image";

export function CategoryCard({ category }: { category: Category }) {
  const tone = Number(category.number) % 3 === 1 ? "bg-crimson" : "bg-royal";

  return (
    <Link
      href={`/atik/${category.slug}`}
      className={cn(
        "group relative grid min-h-[138px] grid-cols-[112px_1fr] overflow-visible rounded-lg border border-royal/10 bg-white shadow-[0_8px_26px_-22px_rgba(11,46,138,0.45)] transition-all duration-300",
        "hover:-translate-y-0.5 hover:border-royal/20 hover:shadow-[0_14px_40px_-20px_rgba(11,46,138,0.24)]",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-royal focus-visible:ring-offset-2",
      )}
    >
      <div className="relative m-3 overflow-visible rounded-md">
        <div className="relative h-full overflow-hidden rounded-md">
          <CategoryImage
            slug={category.slug}
            priority={Number(category.number) <= 3}
          />
        </div>
        <span
          className={cn(
            "absolute -left-4 -top-4 inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-extrabold text-white shadow-soft",
            tone,
          )}
          aria-hidden
        >
          {Number(category.number)}
        </span>
      </div>
      <div className="flex flex-1 flex-col gap-2 py-5 pl-1 pr-5">
        <h3 className="font-display text-lg font-extrabold leading-tight text-royal-900 transition-colors group-hover:text-royal">
          {category.title_ht}
        </h3>
        <p className="line-clamp-2 text-sm font-semibold leading-relaxed text-ink/80">
          {category.description_ht}
        </p>
        <span className="mt-auto inline-flex items-center gap-1 pt-1 text-sm font-extrabold text-royal">
          Li plis
          <span aria-hidden className="transition-transform group-hover:translate-x-0.5">
            →
          </span>
        </span>
      </div>
    </Link>
  );
}
