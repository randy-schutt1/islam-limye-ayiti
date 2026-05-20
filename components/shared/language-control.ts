"use client";

import { useState } from "react";

export type SiteLang = "ht" | "en";

export const SITE_LANGS: { code: SiteLang; label: string }[] = [
  { code: "ht", label: "Kreyòl" },
  { code: "en", label: "English" },
];

const PRODUCTION_SITE_URL = "https://islam-limye-ayiti.vercel.app";

function translatedTargetLang() {
  if (typeof window === "undefined") return null;
  const url = new URL(window.location.href);
  const targetLang = url.searchParams.get("_x_tr_tl");

  if (url.hostname.endsWith(".translate.goog") && targetLang === "en") {
    return "en";
  }

  return null;
}

function currentPublicUrl() {
  const url = new URL(window.location.href);
  const isLocalhost = ["localhost", "127.0.0.1", "::1"].includes(
    url.hostname,
  );

  if (!isLocalhost) return url.href;

  const publicUrl = new URL(PRODUCTION_SITE_URL);
  publicUrl.pathname = url.pathname;
  publicUrl.search = url.search;
  publicUrl.hash = url.hash;
  return publicUrl.href;
}

function untranslatedPublicUrl() {
  const publicUrl = new URL(PRODUCTION_SITE_URL);

  if (typeof window === "undefined") return publicUrl.href;

  publicUrl.pathname = window.location.pathname;
  publicUrl.hash = window.location.hash;
  return publicUrl.href;
}

function googleTranslateUrl(targetLang: Extract<SiteLang, "en">) {
  const url = new URL("https://translate.google.com/translate");
  url.searchParams.set("sl", "ht");
  url.searchParams.set("tl", targetLang);
  url.searchParams.set("u", currentPublicUrl());
  return url.toString();
}

export function useSiteLanguage() {
  const [lang, setLang] = useState<SiteLang>(
    () => translatedTargetLang() ?? "ht",
  );

  function changeLanguage(nextLang: SiteLang) {
    if (nextLang === lang) return;
    if (nextLang === "en") {
      window.location.assign(googleTranslateUrl(nextLang));
      return;
    }
    if (lang === "en") {
      window.location.assign(untranslatedPublicUrl());
      return;
    }
    setLang(nextLang);
  }

  return { lang, changeLanguage };
}
