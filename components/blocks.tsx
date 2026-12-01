import type { CSSProperties } from "react";
import { FORM_MAP, STORE, WA, href, img, tint, type Pair, type Product } from "@/lib/data";
import { Arrow } from "./icons";

/** `--d` reveal delay helper for [data-r] elements. */
export const delay = (seconds: number) => ({ "--d": `${seconds.toFixed(2)}s` }) as CSSProperties;

export function Marquee({ words, className = "" }: { words: string[]; className?: string }) {
  return (
    <div className={`strip ${className}`} aria-hidden="true">
      <div className="track">
        {[0, 1, 2, 3].flatMap((k) => words.map((w, i) => <span key={`${k}-${i}`}>{w}</span>))}
      </div>
    </div>
  );
}

export function Faq({ items }: { items: Pair[] }) {
  return (
    <>
      {items.map(([q, a], i) => (
        <details key={q} open={i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </>
  );
}

export function Cta() {
  return (
    <section className="section cta">
      <canvas className="gl" aria-hidden="true"></canvas>
      <div className="wrap center">
        <span className="eyebrow" data-r="">Begin your ritual</span>
        <h2 className="display" data-r="">
          Restore your body’s <em>natural intelligence</em>
        </h2>
        <p className="lead" data-r="">
          Authentic formulations, transparent sourcing, and uncompromised purity — delivered to your door through our Amazon store, with guidance on WhatsApp whenever you need it.
        </p>
        <div className="btns" data-r="">
          <a className="btn" href={STORE} target="_blank" rel="noopener">
            Shop on Amazon <Arrow />
          </a>
          <a className="btn ghost" href={WA} target="_blank" rel="noopener">
            Talk to our wellness desk
          </a>
        </div>
      </div>
    </section>
  );
}

export function ProductCard({ p, badge, compare = false }: { p: Product; badge?: string; compare?: boolean }) {
  const [form] = FORM_MAP[p.id];
  return (
    <article className="pcard" style={tint(p)} data-pid={p.id} data-form={form} data-r="">
      {badge && <span className="pcard-tag">{badge}</span>}
      <a className="pcard-hit" href={href(p)} aria-label={`Explore ${p.name}`}></a>
      <span className="bw">{p.word}</span>
      <img src={img(p)} alt={p.name} loading="lazy" />
      <small>{p.short}</small>
      <h3>{p.name}</h3>
      <div className="pcard-acts">
        <button className="pcard-btn" type="button" data-qv={p.id}>
          Quick View
        </button>
        {compare && (
          <button className="pcard-btn cmp-btn" type="button" data-cmp={p.id} aria-pressed="false">
            + Compare
          </button>
        )}
        <a className="go" href={href(p)} aria-label={`View ${p.name}`}>
          <Arrow />
        </a>
      </div>
    </article>
  );
}

export function Stats() {
  return (
    <div className="stats">
      <div data-r="">
        <b data-count="10" data-suf="+">10+</b>
        <span>Years Experience</span>
      </div>
      <div data-r="" style={delay(0.08)}>
        <b data-count="15" data-suf="K+">15K+</b>
        <span>Happy Customers</span>
      </div>
      <div data-r="" style={delay(0.16)}>
        <b data-count="100" data-suf="%">100%</b>
        <span>Natural Products</span>
      </div>
      <div data-r="" style={delay(0.24)}>
        <b>GMP</b>
        <span>Certified Quality</span>
      </div>
    </div>
  );
}
