"use client";

import { useMemo, useState } from "react";
import type { Category, FaqItem } from "@/lib/content/types";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { cn } from "@/lib/utils";

export function FaqList({
  faqs,
  categories,
}: {
  faqs: FaqItem[];
  categories: Category[];
}) {
  const [activeSlug, setActiveSlug] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      activeSlug
        ? faqs.filter((f) => f.category_slug === activeSlug)
        : faqs,
    [faqs, activeSlug],
  );

  const usedCategorySlugs = new Set(faqs.map((f) => f.category_slug).filter(Boolean));
  const chipCategories = categories.filter((c) => usedCategorySlugs.has(c.slug));

  return (
    <>
      <div
        role="tablist"
        aria-label="Filtre kategori"
        className="mb-8 flex flex-wrap gap-2"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeSlug === null}
          onClick={() => setActiveSlug(null)}
          className={cn(
            "rounded-full border px-4 py-1.5 text-sm transition",
            activeSlug === null
              ? "border-royal bg-royal text-white"
              : "border-royal/15 bg-white/70 text-muted hover:border-royal/30 hover:text-royal",
          )}
        >
          Tout
        </button>
        {chipCategories.map((c) => (
          <button
            key={c.slug}
            type="button"
            role="tab"
            aria-selected={activeSlug === c.slug}
            onClick={() => setActiveSlug(c.slug)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition",
              activeSlug === c.slug
                ? "border-royal bg-royal text-white"
                : "border-royal/15 bg-white/70 text-muted hover:border-royal/30 hover:text-royal",
            )}
          >
            {c.title_ht}
          </button>
        ))}
      </div>

      <Accordion type="single" collapsible className="rounded-2xl border border-royal/10 bg-white/70 px-6">
        {filtered.map((f) => (
          <AccordionItem key={f.id} value={f.id}>
            <AccordionTrigger>{f.question_ht}</AccordionTrigger>
            <AccordionContent>
              <p className="leading-relaxed text-ink/85">{f.answer_ht}</p>
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </>
  );
}
