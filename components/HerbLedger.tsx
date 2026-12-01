import type { CSSProperties } from "react";

export interface HerbRow {
  name: string;
  botanical: string;
  desc: string;
  /** Primary formulation — its bottle is shown at the end of the row. */
  primary: { name: string; href: string; img: string; c1: string };
  uses: { id: string; name: string; href: string; c1: string }[];
}

const pad2 = (n: number) => String(n).padStart(2, "0");

/**
 * The botanicals set out like a pharmacopoeia index: one ruled line per herb,
 * reading across from its name to what it does and the formulations that carry it.
 */
export default function HerbLedger({ herbs }: { herbs: HerbRow[] }) {
  return (
    <div className="mt-[clamp(30px,4vw,56px)]">
      {/* column captions */}
      <div aria-hidden="true" className="hidden grid-cols-[56px_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,.9fr)_96px] gap-x-[clamp(18px,2.6vw,40px)] pb-[14px] text-[11px] font-bold tracking-[.24em] text-sage uppercase lg:grid">
        <span>No.</span>
        <span>Botanical</span>
        <span>Ayurvedic action</span>
        <span>Found in</span>
        <span />
      </div>

      <ol className="m-0 list-none border-b border-forest-ink/20 p-0">
        {herbs.map((h, i) => (
          <li
            key={h.name}
            data-r=""
            style={{ "--d": `${(i % 4) * 0.06}s` } as CSSProperties}
            className="group relative isolate grid grid-cols-[34px_minmax(0,1fr)_64px] items-center gap-x-[14px] gap-y-[12px] border-t border-forest-ink/20 py-[clamp(18px,2.1vw,28px)] lg:grid-cols-[56px_minmax(0,1fr)_minmax(0,1.15fr)_minmax(0,.9fr)_96px] lg:gap-x-[clamp(18px,2.6vw,40px)]"
          >
            {/* wash of the formulation's colour that sweeps in on hover */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 -inset-x-[clamp(10px,1.6vw,24px)] -z-10 origin-left scale-x-0 opacity-0 transition-[transform,opacity] duration-700 ease-brand group-hover:scale-x-100 group-hover:opacity-100"
              style={{ background: `linear-gradient(90deg, color-mix(in srgb, ${h.primary.c1} 11%, transparent), transparent 78%)` }}
            />

            <span className="self-start pt-[10px] font-disp text-[13px] tracking-[.18em] text-gold-deep lg:self-center lg:pt-0">{pad2(i + 1)}</span>

            <div className="min-w-0 transition-transform duration-500 ease-brand group-hover:translate-x-[8px]">
              <h3 className="font-disp text-[clamp(25px,3.1vw,46px)] leading-[1.05] font-medium text-forest-ink">{h.name}</h3>
              <em className="mt-[5px] block font-serif text-[clamp(16px,1.35vw,19px)] text-gold-ink">{h.botanical}</em>
            </div>

            <p className="order-last col-span-3 m-0 text-[15.5px] leading-[1.65] text-forest-ink/80 lg:order-none lg:col-span-1">{h.desc}</p>

            <ul className="order-last col-span-3 m-0 flex list-none flex-wrap gap-x-[18px] gap-y-[6px] p-0 lg:order-none lg:col-span-1 lg:flex-col">
              {h.uses.map((u) => (
                <li key={u.id}>
                  <a href={u.href} className="inline-flex items-center gap-[9px] font-disp text-[14px] tracking-[.04em] text-forest-ink transition-colors duration-300 hover:text-gold-ink">
                    <i aria-hidden="true" className="size-[7px] flex-none rounded-full" style={{ background: u.c1 }} />
                    <span className="border-b border-transparent transition-colors duration-300 hover:border-gold-ink/60">{u.name}</span>
                  </a>
                </li>
              ))}
            </ul>

            <a href={h.primary.href} aria-label={h.primary.name} tabIndex={-1} className="relative col-start-3 row-start-1 block h-[64px] w-[64px] justify-self-end lg:col-start-auto lg:row-start-auto lg:h-[84px] lg:w-[96px]">
              <img
                src={h.primary.img}
                alt=""
                loading="lazy"
                className="absolute top-1/2 right-0 h-full w-auto max-w-none origin-right -translate-y-1/2 object-contain drop-shadow-[0_10px_12px_rgba(0,0,0,.22)] transition-transform duration-700 ease-brand lg:group-hover:scale-[1.75] lg:group-hover:-rotate-[5deg]"
              />
            </a>
          </li>
        ))}
      </ol>
    </div>
  );
}
