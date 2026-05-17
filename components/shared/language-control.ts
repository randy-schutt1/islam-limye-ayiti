"use client";

import { useState } from "react";

export type SiteLang = "ht";

export const SITE_LANGS: { code: SiteLang; label: string }[] = [
  { code: "ht", label: "Kreyòl" },
];

export function useSiteLanguage() {
  const [lang, setLang] = useState<SiteLang>("ht");

  function changeLanguage(nextLang: SiteLang) {
    if (nextLang === lang) return;
    setLang(nextLang);
  }

  return { lang, changeLanguage };
}
