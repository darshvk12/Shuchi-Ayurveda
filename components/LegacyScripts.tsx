"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    SA_CATALOG?: unknown;
    __saBooted?: boolean;
  }
}

const SCRIPTS = ["/assets/js/main.js?v=12", "/assets/js/fx.js?v=10", "/assets/js/showcase.js?v=12"];

const load = (src: string) =>
  new Promise<void>((resolve) => {
    const s = document.createElement("script");
    s.src = src;
    s.async = false;
    s.onload = s.onerror = () => resolve();
    document.body.appendChild(s);
  });

/**
 * Boots the site's motion layer (hero slider, preloader, scroll effects, quick view,
 * compare, finder, herbarium). It runs once React has hydrated, so the scripts can
 * safely enhance the server-rendered markup.
 */
export default function LegacyScripts({ catalog }: { catalog: unknown }) {
  useEffect(() => {
    if (window.__saBooted) return;
    window.__saBooted = true;
    window.SA_CATALOG = catalog;
    (async () => {
      for (const src of SCRIPTS) await load(src);
    })();
  }, [catalog]);
  return null;
}
