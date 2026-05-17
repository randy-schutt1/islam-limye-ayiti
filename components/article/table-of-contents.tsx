"use client";

import { useEffect, useState } from "react";
import type { Heading } from "@/lib/markdown";
import { cn } from "@/lib/utils";

export function TableOfContents({ headings }: { headings: Heading[] }) {
  const [active, setActive] = useState<string | null>(headings[0]?.slug ?? null);

  useEffect(() => {
    if (headings.length === 0) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-80px 0px -70% 0px", threshold: [0, 1] },
    );

    for (const h of headings) {
      const el = document.getElementById(h.slug);
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [headings]);

  if (headings.length === 0) return null;

  return (
    <nav aria-label="Tab matyè" className="text-sm">
      <ul className="space-y-1">
        {headings.slice(0, 6).map((h, index) => (
          <li key={h.slug}>
            <a
              href={`#${h.slug}`}
              className={cn(
                "flex gap-2 rounded-md px-2 py-2 font-extrabold text-royal-900/75 transition-colors hover:bg-royal-50 hover:text-royal",
                h.depth === 3 && "pl-5 text-xs",
                active === h.slug && "bg-royal-50 text-royal",
              )}
            >
              <span className="min-w-5 text-right">{index + 1}.</span>
              <span className="line-clamp-1">{h.text}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
