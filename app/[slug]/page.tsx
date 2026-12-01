import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import Shell from "@/components/Shell";
import { Faq, Marquee, ProductCard, delay } from "@/components/blocks";
import { Arrow, Leaf } from "@/components/icons";
import { PRODUCTS, RELATED_MAP, WA, byId, bySlug, href, img, pad2, tint, type Pair } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.file }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = bySlug((await params).slug);
  if (!p) return {};
  const title = `${p.name} | ${p.cat} | Shuchi Ayurveda`;
  return {
    title,
    description: p.tagline,
    alternates: { canonical: href(p) },
    openGraph: { title, description: p.tagline, images: ["/assets/img/lineup.webp"] },
  };
}

export default async function ProductPage({ params }: Props) {
  const p = bySlug((await params).slug);
  if (!p) notFound();

  const i = PRODUCTS.indexOf(p);
  const prev = PRODUCTS[(i - 1 + PRODUCTS.length) % PRODUCTS.length];
  const next = PRODUCTS[(i + 1) % PRODUCTS.length];
  const others = RELATED_MAP[p.id].map(([rid, reason]) => [byId(rid), reason] as const);
  const s = p.story;
  const word = p.word[0] + p.word.slice(1).toLowerCase();
  const nm = word + (p.id !== "manthrill" ? "™" : "");
  const f = p.faq;
  const direct = p.amazon.includes("dp/");
  const buyLabel = direct ? "Buy on Amazon" : "Visit our Amazon store";
  const faqs: Pair[] = [
    [`How long does it take to see results with ${nm}?`, f.results],
    [
      `Is ${nm} safe for long-term use?`,
      `Yes, ${nm} is 100% herbal and follows classical Ayurvedic principles. It's designed for long-term use and is safe when used as directed. However, we recommend consulting with an Ayurvedic practitioner for personalized guidance.`,
    ],
    [
      `Can I use ${nm} with other medications?`,
      `Please consult with your healthcare provider or Ayurvedic practitioner before combining ${nm} with prescription medications${f.meds ? ", " + f.meds : ""}. Our team is available via WhatsApp for personalized guidance.`,
    ],
    [`What's the best way to use ${nm}?`, f.time],
    [
      `Does ${nm} have any side effects?`,
      `${nm} is formulated with gentle, time-tested herbs. Some individuals may experience mild adjustments initially, which typically resolve as the body adapts. If you experience any concerns, please consult with our wellness team.`,
    ],
  ];
  let n = 0;

  return (
    <Shell active="Products">
      <main style={tint(p)}>
        <section className="phero">
          <div className="bgword">
            <span className="word" data-fit=".96" data-maxh=".3">{p.word}</span>
          </div>
          <div className="wrap">
            <div>
              <div className="crumbs" data-r="">
                <a href="/">Home</a> / <a href="/products">Products</a> / {p.name}
              </div>
              <span className="eyebrow" data-r="">{p.cat}</span>
              <h1 data-r="">{p.title}</h1>
              <p className="lead" data-r="">{p.tagline}</p>
              <ul className="chips" data-r="">
                <li>{p.pack}</li>
                {p.chips.map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
              <div className="btns" data-r="">
                <a className="btn" href={p.amazon} target="_blank" rel="noopener">
                  {buyLabel} <Arrow />
                </a>
                <a className="btn ghost" href={WA} target="_blank" rel="noopener">
                  Ask on WhatsApp
                </a>
              </div>
            </div>
            <div className="pshot" data-r="">
              <div className="pshot-stage" data-3d="">
                <Leaf kind="sprig" x="2%" y="6%" s="clamp(50px,7vw,96px)" r={-30} i={1} />
                <Leaf kind="leaf" x="84%" y="60%" s="clamp(44px,6vw,84px)" r={40} i={3} />
                <img src={img(p)} alt={`${p.name} — ${p.pack}`} />
                <span className="pshot-shine" aria-hidden="true"></span>
              </div>
              <div className="pshot-ui">
                <button type="button" data-3d-spin="" aria-pressed="false">3D Sway</button>
                <button type="button" data-3d-zoom="" aria-pressed="false">Zoom</button>
                <button type="button" data-3d-reset="">Reset</button>
                <span>Move or drag to inspect</span>
              </div>
            </div>
          </div>
        </section>
        <Marquee words={p.ticker} className="tint" />

        <section className="section light">
          <div className="wrap split">
            <div className="sticky">
              <span className="eyebrow" data-r="">{s.eyebrow}</span>
              <h2 className="display" data-r="" dangerouslySetInnerHTML={{ __html: s.h }} />
              {s.p.map((t, k) => (
                <p key={k} className={k === 0 ? "lead" : undefined} data-r="">
                  {t}
                </p>
              ))}
            </div>
            <div className="cards">
              {s.cards.map(([a, b], k) => (
                <article key={a} className="card" data-r="" style={delay(k * 0.07)}>
                  <h4>{a}</h4>
                  <p>{b}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <span className="eyebrow" data-r="">Ingredients</span>
            <h2 className="display" data-r="">{p.ingr_h}</h2>
            <p className="lead" data-r="">{p.ingr_p}</p>
            {p.ingr.map(([group, rows], g) => (
              <Fragment key={g}>
                {group && (
                  <h3 className="ingr-h" data-r="">
                    {group}
                  </h3>
                )}
                <div className="ingr" data-r="">
                  {rows.map(([a, b, c]) => (
                    <article key={a}>
                      <i>{pad2(++n)}</i>
                      <h4>{a}</h4>
                      <em>{b}</em>
                      <p>{c}</p>
                    </article>
                  ))}
                </div>
              </Fragment>
            ))}
          </div>
        </section>

        <section className="section light">
          <div className="wrap split">
            <div className="sticky">
              <span className="eyebrow" data-r="">How it works</span>
              <h2 className="display" data-r="" dangerouslySetInnerHTML={{ __html: p.works.h }} />
              <p className="lead" data-r="">{p.works.p}</p>
            </div>
            <div className="steps">
              {p.works.steps.map(([a, b], k) => (
                <div key={a} className="step" data-r="">
                  <b>{pad2(k + 1)}</b>
                  <div>
                    <h4>{a}</h4>
                    <p>{b}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap">
            <span className="eyebrow" data-r="">Who can use this</span>
            <h2 className="display" data-r="" dangerouslySetInnerHTML={{ __html: p.who.h }} />
            <div className="who">
              {p.who.items.map(([a, b], k) => (
                <article key={a} data-r="" style={delay((k % 3) * 0.08)}>
                  <h4>{a}</h4>
                  <p>{b}</p>
                </article>
              ))}
            </div>
            <p className="note" data-r="">{p.who.note}</p>
          </div>
        </section>

        <section className="section light">
          <div className="wrap split">
            <div className="sticky">
              <span className="eyebrow" data-r="">How to use</span>
              <h2 className="display" data-r="" dangerouslySetInnerHTML={{ __html: p.use.h }} />
              <p className="disc" data-r="">
                Results vary with individual constitution. Please consult your Ayurvedic practitioner or healthcare provider before starting any new regimen.
              </p>
            </div>
            <div className="rows">
              {p.use.rows.map(([a, b]) => (
                <div key={a} className="row" data-r="">
                  <b>{a}</b>
                  <span>{b}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="buybar">
          <div className="wrap">
            <div>
              <h3>{p.name}</h3>
              <p>
                {p.pack} · {p.chips.join(" · ")}
              </p>
            </div>
            <div className="btns">
              <a className="btn" href={p.amazon} target="_blank" rel="noopener">
                {buyLabel} <Arrow />
              </a>
              <a className="btn ghost" href="/contact">
                Contact us
              </a>
            </div>
          </div>
        </section>

        <section className="section light">
          <div className="wrap faq-grid">
            <div>
              <span className="eyebrow" data-r="">FAQ</span>
              <h2 className="display" data-r="">
                Questions about <em>{nm}</em>
              </h2>
              <p className="lead" data-r="">
                Have a question that&apos;s not answered here? Reach out to us via WhatsApp or email — we&apos;re always happy to assist you.
              </p>
            </div>
            <div data-r="">
              <Faq items={faqs} />
            </div>
          </div>
        </section>

        <nav className="pnav" aria-label="More products">
          <a href={href(prev)} style={tint(prev)}>
            <small>← Previous</small>
            <b>{prev.name}</b>
          </a>
          <a href={href(next)} style={tint(next)}>
            <small>Next →</small>
            <b>{next.name}</b>
          </a>
        </nav>
        <div className="sbar">
          <img src={img(p)} alt="" />
          <span>
            <b>{p.name}</b>
            <small>{p.pack}</small>
          </span>
          <a className="btn" href={p.amazon} target="_blank" rel="noopener">
            {direct ? "Buy now" : "Amazon store"}
          </a>
        </div>

        <section className="section light" style={{ paddingTop: "clamp(60px,7vw,100px)" }}>
          <div className="wrap">
            <span className="eyebrow" data-r="">Recommended Pairings</span>
            <h2 className="display" data-r="">
              Complementary <em>formulations</em>
            </h2>
            <div className="pgrid">
              {others.map(([o, reason]) => (
                <ProductCard key={o.id} p={o} badge={reason} />
              ))}
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
