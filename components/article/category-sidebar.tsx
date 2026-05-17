import Link from "next/link";
import type { Category } from "@/lib/content/types";
import { cn } from "@/lib/utils";

export function CategorySidebar({
  categories,
  activeSlug,
}: {
  categories: Category[];
  activeSlug?: string | null;
}) {
  return (
    <nav aria-label="Lis kategori" className="text-sm">
      <p className="mb-4 font-display text-xs font-semibold uppercase tracking-[0.18em] text-crimson-700">
        Kategori
      </p>
      <ul className="space-y-1 border-l border-royal/10">
        {categories.map((c) => {
          const active = c.slug === activeSlug;
          return (
            <li key={c.id}>
              <Link
                href={`/atik/${c.slug}`}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "-ml-px flex items-center gap-2 border-l-2 py-2 pl-4 transition-colors",
                  active
                    ? "border-gold font-medium text-royal"
                    : "border-transparent text-muted hover:border-royal/20 hover:text-royal",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "inline-flex h-5 w-5 items-center justify-center rounded-md font-display text-[10px] font-semibold",
                    active
                      ? "bg-crimson text-white"
                      : "bg-sand text-muted",
                  )}
                >
                  {c.number}
                </span>
                <span className="line-clamp-1">{c.title_ht}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
