"use client";

import { Globe, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { SITE_LANGS, useSiteLanguage } from "./language-control";

export function LangDropdown() {
  const { lang, changeLanguage } = useSiteLanguage();
  const activeLabel = SITE_LANGS.find((l) => l.code === lang)?.label ?? "Kreyòl";

  if (SITE_LANGS.length === 1) {
    return (
      <span className="notranslate inline-flex items-center gap-1.5 rounded-xl border border-royal/15 bg-white/70 px-3 py-2 text-xs font-medium text-ink/80">
        <Globe className="h-3.5 w-3.5" aria-hidden />
        <span translate="no">{activeLabel}</span>
      </span>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="notranslate inline-flex items-center gap-1.5 rounded-xl border border-royal/15 bg-white/70 px-3 py-2 text-xs font-medium text-ink/80 transition hover:border-royal/30 hover:text-royal">
        <Globe className="h-3.5 w-3.5" aria-hidden />
        <span translate="no">{activeLabel}</span>
        <ChevronDown className="h-3 w-3 opacity-60" aria-hidden />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="notranslate">
        {SITE_LANGS.map((l) => (
          <DropdownMenuItem
            key={l.code}
            onSelect={() => changeLanguage(l.code)}
            className={lang === l.code ? "bg-sand text-royal" : ""}
          >
            <span className="mr-2 inline-block w-6 text-xs font-mono text-muted">
              {l.code.toUpperCase()}
            </span>
            <span translate="no">{l.label}</span>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
