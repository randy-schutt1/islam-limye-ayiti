"use client";

import { useEffect, useRef } from "react";
import { createRoot, type Root } from "react-dom/client";
import { AyahCard } from "./ayah-card";
import { Callout } from "./callout";

export function ArticleBody({ html }: { html: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const rootsRef = useRef<Root[]>([]);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    // Tear down any previously mounted React islands inside the markdown.
    for (const r of rootsRef.current) r.unmount();
    rootsRef.current = [];

    const directives = root.querySelectorAll<HTMLElement>("[data-directive]");
    for (const node of directives) {
      const kind = node.dataset.directive!;
      const innerHTML = node.innerHTML;
      const ref = node.dataset.ref || undefined;
      const type = (node.dataset.type as "info" | "note" | "gentle") || "info";

      const mount = document.createElement("div");
      node.replaceWith(mount);
      const r = createRoot(mount);
      rootsRef.current.push(r);

      if (kind === "ayah" || kind === "hadith") {
        r.render(
          <AyahCard reference={ref} variant={kind === "hadith" ? "hadith" : "ayah"}>
            <span dangerouslySetInnerHTML={{ __html: innerHTML }} />
          </AyahCard>,
        );
      } else if (kind === "callout") {
        r.render(
          <Callout type={type}>
            <span dangerouslySetInnerHTML={{ __html: innerHTML }} />
          </Callout>,
        );
      }
    }

    return () => {
      for (const r of rootsRef.current) r.unmount();
      rootsRef.current = [];
    };
  }, [html]);

  return (
    <div
      ref={ref}
      className="prose prose-stone max-w-none prose-headings:font-display prose-headings:font-extrabold prose-headings:tracking-normal prose-headings:text-royal-900 prose-h2:text-2xl prose-p:text-[15px] prose-p:font-medium prose-p:leading-7 prose-p:text-ink/90 prose-a:text-royal prose-a:no-underline hover:prose-a:underline prose-strong:text-ink prose-blockquote:border-l-gold prose-blockquote:text-ink/80 prose-code:bg-sand prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded-md prose-code:text-royal prose-code:before:content-none prose-code:after:content-none prose-li:text-ink/90 prose-img:rounded-lg"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
