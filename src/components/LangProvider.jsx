"use client";

import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { content } from "@/content/content";

const LangContext = createContext(null);
const useIsoLayoutEffect = typeof window !== "undefined" ? useLayoutEffect : useEffect;

// Page metadata follows the language toggle, so crawlers that run JS and
// anyone sharing a link see the right description.
function applyMeta(lang) {
  const { description, title } = content[lang].meta;
  for (const selector of ['meta[name="description"]', 'meta[property="og:description"]', 'meta[name="twitter:description"]']) {
    for (const tag of document.querySelectorAll(selector)) tag.setAttribute("content", description);
  }
  const heading = document.title.replace(/^(.*) · fabisiak\.dev$/, "$1");
  const isHome = heading === content.en.meta.title || heading === content.pt.meta.title;
  if (isHome) document.title = `${title} · fabisiak.dev`;
}

export function LangProvider({ children }) {
  const [lang, setLang] = useState("en");

  useIsoLayoutEffect(() => {
    const saved = window.localStorage.getItem("fabisiak-lang");
    if (saved === "en" || saved === "pt") setLang(saved);
    // First visit: follow the browser language instead of assuming English.
    else if (navigator.languages?.some((code) => code.toLowerCase().startsWith("pt"))) setLang("pt");
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
    window.localStorage.setItem("fabisiak-lang", lang);
    applyMeta(lang);
    window.__beam?.();
  }, [lang]);

  const value = useMemo(() => ({ lang, setLang, t: content[lang] }), [lang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  return useContext(LangContext);
}
