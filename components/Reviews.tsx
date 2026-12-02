"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent } from "react";
import Stars from "./Stars";

export interface ReviewItem {
  name: string;
  location: string;
  rating: number;
  title: string;
  quote: string;
  product: { name: string; href: string; img: string; c1: string; c2: string };
}

const initials = (name: string) =>
  name
    .split(/\s+/)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

const pad2 = (n: number) => String(n).padStart(2, "0");

const Chevron = ({ dir }: { dir: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="block" aria-hidden="true">
    <path d={dir === "right" ? "M4 12h16M14 6l6 6-6 6" : "M20 12H4M10 6l-6 6 6 6"} />
  </svg>
);

const ctrlBtn =
  "grid size-[46px] flex-none cursor-pointer place-items-center rounded-full border border-cream/30 text-cream transition-colors duration-300 hover:border-gold-light hover:bg-gold-light hover:text-forest-deep";

export default function Reviews({ reviews, shareHref, storeHref }: { reviews: ReviewItem[]; shareHref: string; storeHref: string }) {
  const count = reviews.length;
  const [cur, setCur] = useState(0);
  const [auto, setAuto] = useState(true); // autoplay until the visitor takes control
  const [hold, setHold] = useState(false); // hover / keyboard focus
  const [inView, setInView] = useState(false);
  const [reduced, setReduced] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<number | null>(null);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.35 });
    if (root.current) io.observe(root.current);
    return () => {
      mq.removeEventListener("change", sync);
      io.disconnect();
    };
  }, []);

  const go = useCallback((i: number) => setCur(((i % count) + count) % count), [count]);
  const pick = (i: number) => {
    setAuto(false);
    go(i);
  };

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
    let to: number | undefined;
    if (step) to = (cur + step + count) % count;
    else if (e.key === "Home") to = 0;
    else if (e.key === "End") to = count - 1;
    if (to === undefined) return;
    e.preventDefault();
    pick(to);
    tabs.current[to]?.focus();
  };

  const onPointerDown = (e: PointerEvent) => {
    if (e.pointerType !== "mouse") swipe.current = e.clientX;
  };
  const onPointerUp = (e: PointerEvent) => {
    if (swipe.current === null) return;
    const dx = e.clientX - swipe.current;
    swipe.current = null;
    if (Math.abs(dx) > 45) pick(cur + (dx < 0 ? 1 : -1));
  };

  const playing = auto && !reduced && count > 1;
  const running = playing && inView && !hold;

  return (
    <div
      ref={root}
      data-r=""
      className="mt-[clamp(32px,4vw,52px)] grid items-stretch gap-[clamp(20px,2.4vw,32px)] lg:grid-cols-[minmax(0,1.32fr)_minmax(0,.68fr)]"
      onMouseEnter={() => setHold(true)}
      onMouseLeave={() => setHold(false)}
      onFocus={() => setHold(true)}
      onBlur={() => setHold(false)}
    >
      {/* ---------- featured review ---------- */}
      <div
        id="rev-panel"
        role="tabpanel"
        aria-labelledby={`rev-tab-${cur}`}
        aria-live={playing ? "off" : "polite"}
        className="relative isolate flex touch-pan-y flex-col overflow-hidden rounded-[4px] bg-forest p-[clamp(24px,3.4vw,52px)] text-cream shadow-[0_40px_80px_-48px_rgba(14,42,30,.75)]"
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
      >
        {/* product-tinted glow, cross-fades with the active review */}
        {reviews.map((r, i) => (
          <div
            key={r.name}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 -z-10 transition-opacity duration-300 ease-brand ${i === cur ? "opacity-100" : "opacity-0"}`}
            style={{
              background: `radial-gradient(90% 80% at 100% 0%, color-mix(in srgb, ${r.product.c1} 52%, transparent), transparent 62%), radial-gradient(70% 60% at 0% 100%, color-mix(in srgb, ${r.product.c2} 60%, transparent), transparent 70%)`,
            }}
          />
        ))}
        <span aria-hidden="true" className="pointer-events-none absolute right-[clamp(16px,3vw,44px)] bottom-[clamp(40px,6vw,90px)] -z-10 h-[.5em] font-serif text-[clamp(180px,22vw,300px)] leading-none text-gold/[.12] select-none">
          ”
        </span>

        {/* slides share one grid cell so the card keeps a stable height */}
        <div className="grid flex-1">
          {reviews.map((r, i) => {
            const on = i === cur;
            return (
              <figure
                key={r.name}
                aria-hidden={!on}
                className={`col-start-1 row-start-1 m-0 flex flex-col ${on ? "animate-rev-in" : "pointer-events-none invisible opacity-0"}`}
              >
                <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
                  <div className="flex items-center gap-3 text-gold">
                    <Stars value={r.rating} size={17} />
                    <span className="font-disp text-[13px] tracking-[.18em] text-gold-light">{r.rating.toFixed(1)} / 5</span>
                  </div>
                  <a
                    href={r.product.href}
                    tabIndex={on ? undefined : -1}
                    className="group inline-flex items-center gap-3 rounded-full border border-cream/20 bg-cream/[.06] py-[5px] pr-4 pl-[5px] transition-colors duration-300 hover:border-gold-light/70 hover:bg-cream/[.12]"
                  >
                    <span
                      className="grid size-[38px] flex-none place-items-center overflow-hidden rounded-full"
                      style={{ background: `linear-gradient(150deg, ${r.product.c1}, ${r.product.c2})` }}
                    >
                      <img src={r.product.img} alt="" loading="lazy" className="h-[30px] w-auto max-w-none object-contain" />
                    </span>
                    <span className="flex flex-col leading-tight">
                      <span className="text-[10px] font-bold tracking-[.22em] text-cream/60 uppercase">Reviewed</span>
                      <span className="font-disp text-[13.5px] tracking-[.04em] text-cream group-hover:text-gold-light">{r.product.name}</span>
                    </span>
                  </a>
                </div>

                <blockquote className="m-0 mt-[clamp(24px,3vw,40px)] flex-1">
                  <p className="font-disp text-[clamp(12px,1vw,13.5px)] font-semibold tracking-[.22em] text-gold-light uppercase">{r.title}</p>
                  <p className="mt-4 font-serif text-[clamp(21px,2.15vw,30px)] leading-[1.42] text-cream italic">“{r.quote}”</p>
                </blockquote>

                <figcaption className="mt-[clamp(24px,3vw,40px)] flex items-center gap-4">
                  <span aria-hidden="true" className="grid size-[50px] flex-none place-items-center rounded-full border border-gold/60 bg-forest-deep/50 font-disp text-[15px] font-semibold tracking-[.08em] text-gold-light">
                    {initials(r.name)}
                  </span>
                  <span className="flex flex-col">
                    <cite className="font-disp text-[17px] font-semibold tracking-[.02em] text-cream not-italic">{r.name}</cite>
                    <span className="text-[13px] text-cream/65">{r.location}</span>
                  </span>
                </figcaption>
              </figure>
            );
          })}
        </div>

        {/* controls */}
        <div className="mt-[clamp(22px,2.6vw,34px)] flex items-center gap-3 border-t border-cream/15 pt-[clamp(18px,2vw,26px)]">
          <button type="button" className={ctrlBtn} aria-label="Previous review" onClick={() => pick(cur - 1)}>
            <Chevron dir="left" />
          </button>
          <button type="button" className={ctrlBtn} aria-label="Next review" onClick={() => pick(cur + 1)}>
            <Chevron dir="right" />
          </button>
          <span className="ml-1 font-disp text-[13px] tracking-[.16em] text-cream/60 sm:ml-2 sm:tracking-[.2em]">
            <b className="text-[20px] font-semibold text-gold-light">{pad2(cur + 1)}</b> / {pad2(count)}
          </span>
          {!reduced && count > 1 && (
            <button
              type="button"
              onClick={() => setAuto((a) => !a)}
              aria-pressed={!auto}
              className="ml-auto inline-flex cursor-pointer items-center gap-2 text-[11px] font-bold tracking-[.2em] text-cream/60 uppercase transition-colors duration-300 hover:text-gold-light"
            >
              <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" className="block" aria-hidden="true">
                {auto ? <path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /> : <path d="M8 5l11 7-11 7V5z" />}
              </svg>
              {auto ? "Pause" : "Play"}
            </button>
          )}
        </div>

        {/* autoplay progress — when the bar completes, the next review is shown */}
        {playing && (
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[3px] bg-cream/10">
            <span
              key={cur}
              className="block h-full origin-left animate-rev-progress bg-gradient-to-r from-gold to-gold-light"
              style={{ animationPlayState: running ? "running" : "paused" } as CSSProperties}
              onAnimationEnd={() => go(cur + 1)}
            />
          </span>
        )}
      </div>

      {/* ---------- reviewer index ---------- */}
      <div className="flex flex-col">
        <div role="tablist" aria-label="Customer reviews" aria-orientation="vertical" className="flex flex-col border-b border-forest-ink/15">
          {reviews.map((r, i) => {
            const on = i === cur;
            return (
              <button
                key={r.name}
                ref={(el) => {
                  tabs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`rev-tab-${i}`}
                aria-selected={on}
                aria-controls="rev-panel"
                tabIndex={on ? 0 : -1}
                onClick={() => pick(i)}
                onKeyDown={onTabKey}
                className={`grid w-full cursor-pointer grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-3 border-t border-l-2 border-t-forest-ink/15 py-[16px] pr-3 text-left transition-[background-color,border-color,padding] duration-300 ease-brand sm:gap-4 sm:py-[18px] sm:pr-4 ${
                  on ? "border-l-forest bg-ivory pl-4 sm:pl-5" : "border-l-transparent pl-2.5 hover:bg-forest/[.05] sm:pl-3"
                }`}
              >
                <span
                  aria-hidden="true"
                  className={`grid size-[42px] place-items-center rounded-full border font-disp text-[13px] font-semibold tracking-[.06em] transition-colors duration-300 ${
                    on ? "border-forest bg-forest text-gold-light" : "border-forest-ink/20 text-gold-deep"
                  }`}
                >
                  {initials(r.name)}
                </span>
                <span className="min-w-0">
                  <b className="block truncate font-disp text-[16px] font-semibold text-forest-ink">{r.name}</b>
                  <small className="mt-[2px] flex items-center gap-2 text-[13px] text-sage">
                    <i aria-hidden="true" className="size-[7px] flex-none rounded-full" style={{ background: r.product.c1 }} />
                    <span className="truncate">
                      {r.product.name} · {r.location}
                    </span>
                  </small>
                </span>
                <Stars value={r.rating} size={12} className="text-[#b8892f]" />
              </button>
            );
          })}
        </div>

        <div className="mt-auto pt-[clamp(22px,2.4vw,30px)]">
          <p className="font-disp text-[16px] font-semibold text-forest-ink">Tried a Shuchi formulation?</p>
          <p className="mt-1 text-[14.5px] leading-[1.6] text-sage">Share your experience with our wellness desk, or see what shoppers say on Amazon.</p>
          <div className="mt-4 flex flex-wrap gap-x-7 gap-y-3">
            {[
              ["Share your story", shareHref],
              ["Reviews on Amazon", storeHref],
            ].map(([label, to]) => (
              <a
                key={label}
                href={to}
                target="_blank"
                rel="noopener"
                className="group inline-flex items-center gap-2 border-b border-gold-ink/40 pb-[3px] text-[12px] font-bold tracking-[.18em] text-gold-ink uppercase transition-colors duration-300 hover:border-forest hover:text-forest"
              >
                {label}
                <span className="transition-transform duration-300 ease-brand group-hover:translate-x-1">
                  <Chevron dir="right" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
