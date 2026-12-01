import raw from "@/data/site.json";

export type Pair = [string, string];
export type Triple = [string, string, string];

export interface Product {
  id: string;
  /** URL slug, e.g. "heartiva-combo" → /heartiva-combo */
  file: string;
  name: string;
  word: string;
  cat: string;
  title: string;
  short: string;
  tagline: string;
  pack: string;
  chips: string[];
  hl: [string, string];
  c1: string;
  c2: string;
  acc: string;
  amazon: string;
  ticker: string[];
  story: { eyebrow: string; h: string; p: string[]; cards: Pair[] };
  ingr_h: string;
  ingr_p: string;
  ingr: [string, Triple[]][];
  works: { h: string; p: string; steps: Pair[] };
  who: { h: string; note: string; items: Pair[] };
  use: { h: string; rows: Pair[] };
  faq: { results: string; meds: string; time: string };
}

interface Site {
  store: string;
  wa: string;
  products: Product[];
  concern: Record<string, string>;
  herbs: [string, string, string, string][];
  process: [string, string, string, string, string][];
  certs: Triple[];
  formMap: Record<string, Triple>;
  relatedMap: Record<string, Pair[]>;
  social: Triple[];
}

const site = raw as unknown as Site;

export const STORE = site.store;
export const WA = site.wa;
export const PRODUCTS = site.products;
export const CONCERN = site.concern;
export const HERBS = site.herbs;
export const PROCESS = site.process;
export const CERTS = site.certs;
export const FORM_MAP = site.formMap;
export const RELATED_MAP = site.relatedMap;
export const SOCIAL = site.social;
export const SITE_URL = "https://shuchiayurveda.com";

export const PAGES: Pair[] = [
  ["Home", "/"],
  ["Products", "/products"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export const byId = (id: string): Product => {
  const p = PRODUCTS.find((x) => x.id === id);
  if (!p) throw new Error(`Unknown product: ${id}`);
  return p;
};

export const bySlug = (slug: string) => PRODUCTS.find((p) => p.file === slug);

export const href = (p: Product) => `/${p.file}`;
export const img = (p: Product | string) => `/assets/img/p-${typeof p === "string" ? p : p.id}.webp`;

/** CSS custom properties that tint a block with a product's palette. */
export const tint = (p: Product) =>
  ({ "--c1": p.c1, "--c2": p.c2, "--acc": p.acc }) as React.CSSProperties;

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Data consumed by the vanilla interaction scripts (quick view, compare, finder, herbarium). */
export function catalog() {
  const products = PRODUCTS.map((p) => {
    const [form, formLabel, formType] = FORM_MAP[p.id];
    return {
      id: p.id,
      file: href(p),
      name: p.name,
      word: p.word,
      cat: p.cat,
      concern: CONCERN[p.id],
      short: p.short,
      tagline: p.tagline,
      pack: p.pack,
      form,
      formLabel,
      formType,
      chips: p.chips,
      hl: p.hl,
      c1: p.c1,
      c2: p.c2,
      acc: p.acc,
      amazon: p.amazon,
      ingr: p.ingr.flatMap(([group, rows]) =>
        rows.map(([name, botanical, desc]) => ({ name, botanical, desc, group })),
      ),
      who: p.who.items.slice(0, 4).map(([a]) => a),
      dosage: p.use.rows[0]?.[1] ?? "",
      story: p.story.p[0],
      related: RELATED_MAP[p.id].map(([rid]) => rid),
    };
  });
  const herbs = HERBS.map(([name, botanical, desc, primary], index) => {
    let key = name.toLowerCase().split(" ")[0];
    if (key === "arjuna") key = "arjun";
    const matches = PRODUCTS.filter(
      (p) => p.id === primary || p.ingr.some(([, rows]) => rows.some(([nm]) => nm.toLowerCase().includes(key))),
    ).map((p) => p.id);
    return { index, name, botanical, desc, primary, products: matches };
  });
  return { products, herbs, wa: WA };
}
