"use client";

import { useEffect, useState } from "react";

export type SiteLang = "ht" | "en";

export const SITE_LANGS: { code: SiteLang; label: string }[] = [
  { code: "ht", label: "Kreyòl" },
  { code: "en", label: "English" },
];

const STORAGE_KEY = "islam-limye-lang";
const COOKIE_NAME = "googtrans";
const TRANSLATE_SRC =
  "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";

declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: {
      translate?: {
        TranslateElement?: new (
          options: Record<string, unknown>,
          element: string,
        ) => void;
      };
    };
  }
}

function setTranslateCookie(value: string, maxAge = 60 * 60 * 24 * 365) {
  document.cookie = `${COOKIE_NAME}=${value}; path=/; max-age=${maxAge}; SameSite=Lax`;

  const host = window.location.hostname;
  if (host.includes(".")) {
    document.cookie = `${COOKIE_NAME}=${value}; path=/; domain=.${host}; max-age=${maxAge}; SameSite=Lax`;
  }
}

function clearTranslateCookie() {
  setTranslateCookie("", 0);
  document.cookie = `${COOKIE_NAME}=; path=/; max-age=0; SameSite=Lax`;
}

function ensureTranslateElement() {
  if (document.getElementById("google_translate_element")) return;

  const host = document.createElement("div");
  host.id = "google_translate_element";
  host.className = "hidden";
  document.body.appendChild(host);
}

function loadTranslateScript() {
  ensureTranslateElement();

  window.googleTranslateElementInit = () => {
    if (!window.google?.translate?.TranslateElement) return;
    new window.google.translate.TranslateElement(
      {
        pageLanguage: "ht",
        includedLanguages: "en",
        autoDisplay: false,
      },
      "google_translate_element",
    );
  };

  if (document.querySelector(`script[src="${TRANSLATE_SRC}"]`)) return;
  const script = document.createElement("script");
  script.src = TRANSLATE_SRC;
  script.async = true;
  document.body.appendChild(script);
}

function applyTranslate(lang: SiteLang) {
  if (lang === "ht") {
    clearTranslateCookie();
    window.localStorage.setItem(STORAGE_KEY, "ht");
    window.location.reload();
    return;
  }

  window.localStorage.setItem(STORAGE_KEY, "en");
  setTranslateCookie("/ht/en");

  const select = document.querySelector<HTMLSelectElement>(".goog-te-combo");
  if (select) {
    select.value = "en";
    select.dispatchEvent(new Event("change"));
    return;
  }

  window.location.reload();
}

export function useSiteLanguage() {
  const [lang, setLang] = useState<SiteLang>(() => {
    if (typeof window === "undefined") return "ht";
    return window.localStorage.getItem(STORAGE_KEY) === "en" ? "en" : "ht";
  });

  useEffect(() => {
    if (lang === "en") setTranslateCookie("/ht/en");
    loadTranslateScript();
  }, [lang]);

  function changeLanguage(nextLang: SiteLang) {
    if (nextLang === lang) return;
    setLang(nextLang);
    applyTranslate(nextLang);
  }

  return { lang, changeLanguage };
}
