"use client";

import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";
import { SITE_LANGS, useSiteLanguage } from "./language-control";

export function LangSwitcher() {
  const { lang, changeLanguage } = useSiteLanguage();

  if (SITE_LANGS.length === 1) {
    return (
      <div className="notranslate flex items-center gap-2 text-xs text-muted">
        <Globe className="h-3.5 w-3.5" aria-hidden />
        <span translate="no">HT</span>
      </div>
    );
  }

  return (
    <div className="notranslate flex items-center gap-2 text-xs text-muted">
      <Globe className="h-3.5 w-3.5" aria-hidden />
      <ul className="flex items-center gap-1" role="list">
        {SITE_LANGS.map((l) => (
          <li key={l.code}>
            <button
              type="button"
              aria-current={lang === l.code ? "true" : undefined}
              title={l.label}
              onClick={() => changeLanguage(l.code)}
              className={cn(
                "rounded-full px-2 py-0.5 transition",
                lang === l.code
                  ? "bg-royal/10 text-royal"
                  : "hover:text-royal",
              )}
            >
              <span translate="no">{l.code.toUpperCase()}</span>
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
