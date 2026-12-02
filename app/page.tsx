import type { CSSProperties } from "react";
import HerbLedger, { type HerbRow } from "@/components/HerbLedger";
import Reviews, { type ReviewItem } from "@/components/Reviews";
import Shell from "@/components/Shell";
import Stars from "@/components/Stars";
import WhyBridge from "@/components/WhyBridge";
import { Cta, Faq, Marquee, Stats, delay } from "@/components/blocks";
import { Arrow, ArrowLeft, CertMark, Leaf } from "@/components/icons";
import { REVIEWS, REVIEW_SUMMARY } from "@/data/reviews";
import { CERTS, CONCERN, HERBS, PROCESS, PRODUCTS, STORE, WA, byId, href, img, pad2, tint, type Pair } from "@/lib/data";

export const metadata = { alternates: { canonical: "/" } };

const FAQS: Pair[] = [
  ["Are your products 100% natural and safe?", "Yes, all our products are 100% natural and made from authentic Ayurvedic herbs. We follow GMP and ISO certified manufacturing processes to ensure the highest quality and safety standards. Our formulations are free from artificial preservatives, parabens, and harmful chemicals."],
  ["How long does it take to see results?", "Results vary based on individual body constitution and the product used. Generally, you may start noticing improvements within 2-4 weeks of consistent use. For best results, we recommend following the prescribed dosage for at least 60-90 days, as Ayurvedic treatments work on restoring natural balance over time."],
  ["Can I use your products with other medications?", "We recommend consulting with your Ayurvedic practitioner or healthcare provider before combining our products with prescription medications. Our team is available via WhatsApp for personalized guidance on product compatibility and dosage."],
  ["Do you ship internationally?", "Currently, we primarily serve customers within India through our Amazon store and direct orders. For international shipping inquiries, please contact us directly through our contact page or WhatsApp, and we'll assist you with available options."],
  ["What makes Shuchi Ayurveda products different?", "Our products are rooted in classical Ayurvedic texts like Charaka, Sushruta, and Ashtanga Hridayam. We blend ancient Rasayana principles with modern GMP-certified manufacturing. Every formulation is crafted with authentic herbs, transparent sourcing, and uncompromised purity to restore your body's natural intelligence."],
  ["How should I store your products?", "Store our products in a cool, dry place away from direct sunlight. Keep them in their original containers with the lid tightly closed. Avoid storing near strong odors or in high humidity areas. Check the expiration date and use within the recommended timeframe."],
];

const DOSSIER: Pair[] = [
  ["Classical Lineage", "Deep roots in classical Ayurvedic tradition and medicinal science — guided by Charaka, Sushruta, and Ashtanga Hridayam."],
  ["Uncompromised Purity", "Formulated with the restorative power of authentic Ayurvedic herbs, prioritizing safety and effectiveness in every bottle."],
  ["GMP & ISO Certified", "Manufactured under certified GMP and ISO quality standards, free from artificial preservatives, parabens, and harmful chemicals."],
  ["Holistic All-Age Care", "Preferred herbal and nutraceutical wellness solutions crafted for everyday balance across generations."],
];

const titleCase = (w: string) => w[0] + w.slice(1).toLowerCase();

function Intro() {
  return (
    <>
      {/* hide the page chrome until the intro finishes (removed again by main.js) */}
      <script dangerouslySetInnerHTML={{ __html: "document.body.classList.add('pre')" }} />
      <div className="intro" role="status" aria-label="Shuchi Ayurveda intro">
        <video src="/assets/video/intro.mp4?v=3" autoPlay muted loop playsInline preload="auto"></video>
        <div className="intro-vig" aria-hidden="true"></div>
        <div className="intro-core">
          <div className="intro-logo">
            <img src="/assets/img/logo-light.png" alt="Shuchi Ayurveda" />
          </div>
          <div className="intro-tag">
            <i></i>
            <span>Pure herbs · Timeless wisdom</span>
            <i></i>
          </div>
          <div className="intro-bar">
            <b>
              <u></u>
            </b>
          </div>
          <div className="intro-pct">0%</div>
          <div className="intro-stat">Awakening classical wisdom</div>
        </div>
      </div>
    </>
  );
}

function Hero() {
  return (
    <div className="hero" aria-roledescription="carousel" aria-label="Our Ayurvedic products">
      {PRODUCTS.map((p, i) => {
        const k = i % 2 === 0 ? "leaf" : "sprig";
        const k2 = i % 2 === 0 ? "sprig" : "leaf";
        const o = i * 23;
        return (
          <section key={p.id} className={`slide${i === 0 ? " cur" : ""}`} style={tint(p)} aria-label={p.name}>
            <div className="layer l-word">
              <span className="word" data-fit=".94" data-maxh=".34">{p.word}</span>
            </div>
            <div className="layer l-shadow">
              <i className="floor"></i>
            </div>
            <div className="layer l-corner">
              <Leaf kind={k2} x="-4%" y="56%" s="clamp(140px,17vw,270px)" r={24 + o} i={i + 5} />
              <Leaf kind={k} x="87%" y="-6%" s="clamp(120px,14vw,220px)" r={200 - o} i={i + 6} />
            </div>
            <div className="layer l-prod">
              <img src={img(p)} alt={`${p.name} — ${p.pack}`} loading={i === 0 ? undefined : "lazy"} />
            </div>
            <div className="layer l-leaf">
              <Leaf kind={k} x="24%" y="20%" s="clamp(34px,4.4vw,66px)" r={-28 + o} i={i} />
              <Leaf kind={k2} x="71%" y="24%" s="clamp(40px,5.2vw,80px)" r={32 - o} i={i + 1} />
              <Leaf kind={k} x="12%" y="38%" s="clamp(44px,5.6vw,88px)" r={-64 + o} i={i + 2} />
              <Leaf kind={k2} x="83%" y="46%" s="clamp(38px,4.8vw,74px)" r={48 + o} i={i + 3} />
              <Leaf kind={k} x="65%" y="70%" s="clamp(30px,3.8vw,58px)" r={118 - o} i={i + 4} />
            </div>
            <div className="layer l-info">
              <div className="info">
                <span className="cat">{p.cat}</span>
                <h2>{p.name}</h2>
                <p>{p.tagline}</p>
                <div className="btns">
                  <a className="btn" href={href(p)}>
                    Discover <Arrow />
                  </a>
                  <a className="btn ghost" href={p.amazon} target="_blank" rel="noopener">
                    Buy on Amazon
                  </a>
                </div>
              </div>
              <div className="spec">
                <div className="num">
                  0{i + 1}
                  <small>/ 0{PRODUCTS.length}</small>
                </div>
                <ul>
                  <li>{p.pack}</li>
                  <li>{p.hl[0]}</li>
                  <li>{p.hl[1]}</li>
                </ul>
              </div>
            </div>
          </section>
        );
      })}
      <div className="hero-ui">
        <div className="tabs">
          {PRODUCTS.map((p) => (
            <button key={p.id} aria-label={p.name}>
              {titleCase(p.word)}
            </button>
          ))}
          <i className="ul"></i>
        </div>
        <button className="arrow prev" aria-label="Previous product">
          <ArrowLeft />
        </button>
        <button className="arrow next" aria-label="Next product">
          <Arrow />
        </button>
      </div>
    </div>
  );
}

function Process() {
  return (
    <div className="proc-folio" role="region" aria-label="Formulation journey stages">
      {PROCESS.map(([title, desc, kicker, tag, icon], i) => (
        <article key={title} className={`proc-blade${i === 0 ? " is-active" : ""}`} data-proc-blade={i}>
          <button type="button" className="pb-trigger" aria-expanded={i === 0 ? "true" : "false"} aria-controls={`proc-panel-${i + 1}`}>
            <span className="pb-num">0{i + 1}</span>
            <span className="pb-dot" aria-hidden="true"></span>
            <span className="pb-spine">{title}</span>
          </button>
          <div className="pb-panel" id={`proc-panel-${i + 1}`}>
            <div className="pb-panel-inner">
              <div className="pb-top">
                <span className="pb-meta">
                  Stage 0{i + 1} — {kicker}
                </span>
                <span className="pb-tag">{tag}</span>
              </div>
              <div className="pb-body">
                <div className="pb-glyph">
                  <span className="pb-big" aria-hidden="true">
                    0{i + 1}
                  </span>
                  <div className="pb-ic" dangerouslySetInnerHTML={{ __html: icon }} />
                </div>
                <h3>{title}</h3>
                <p>{desc}</p>
              </div>
              <div className="pb-foot">
                <div className="pb-trace" aria-hidden="true">
                  {PROCESS.map((_, j) => (
                    <i key={j} className={j === i ? "on" : ""}></i>
                  ))}
                </div>
                {i < PROCESS.length - 1 ? (
                  <button type="button" className="pb-next" data-proc-next="">
                    Next: Stage 0{i + 2} <Arrow />
                  </button>
                ) : (
                  <a className="pb-next" href="/products">
                    Explore formulations <Arrow />
                  </a>
                )}
              </div>
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}


export default function HomePage() {
  const reviews: ReviewItem[] = REVIEWS.map((r) => {
    const p = byId(r.productId);
    return {
      name: r.name,
      location: r.location,
      rating: r.rating,
      title: r.title,
      quote: r.quote,
      product: { name: p.name, href: href(p), img: img(p), c1: p.c1, c2: p.c2 },
    };
  });
  const herbs: HerbRow[] = HERBS.map(([name, botanical, desc, primaryId]) => {
    let key = name.toLowerCase().split(" ")[0];
    if (key === "arjuna") key = "arjun";
    const primary = byId(primaryId);
    const uses = PRODUCTS.filter((p) => p.id === primaryId || p.ingr.some(([, rows]) => rows.some(([nm]) => nm.toLowerCase().includes(key))))
      .sort((x, y) => Number(y.id === primaryId) - Number(x.id === primaryId))
      .map((p) => ({ id: p.id, name: p.name, href: href(p), c1: p.c1 }));
    return { name, botanical, desc, primary: { name: primary.name, href: href(primary), img: img(primary), c1: primary.c1 }, uses };
  });
  const shareHref = `${WA}?text=${encodeURIComponent("Hello Shuchi Ayurveda, I'd like to share my experience with your products.")}`;

  return (
    <Shell active="Home" before={<Intro />}>
      <main>
        <Hero />
        <Marquee words={["GMP Certified", "ISO Certified", "100% Natural", "Classical Ayurvedic Texts", "Authentic Herbs", "Uncompromised Purity", "15K+ Happy Customers"]} />

        <section className="section manifesto" id="manifesto">
          <span className="deco" data-float="-.18" data-rot="-24" style={{ left: "4%", top: "16%", width: "clamp(70px,9vw,150px)" }}>
            <svg viewBox="0 0 120 150"><use href="#sprig" /></svg>
          </span>
          <span className="deco" data-float=".22" data-rot="38" style={{ right: "6%", top: "52%", width: "clamp(60px,8vw,130px)" }}>
            <svg viewBox="0 0 100 150"><use href="#leaf" /></svg>
          </span>
          <span className="deco" data-float="-.1" data-rot="140" style={{ right: "22%", top: "8%", width: "clamp(36px,4vw,70px)" }}>
            <svg viewBox="0 0 100 150"><use href="#leaf" /></svg>
          </span>
          <div className="wrap">
            <span className="eyebrow" data-r="">Our Philosophy</span>
            <p className="big" data-scrub="">
              Rooted in the classical texts of Charaka, Sushruta, and Ashtanga Hridayam. Crafted with authentic herbs, transparent sourcing, and uncompromised purity — to <em>restore your body’s natural intelligence.</em>
            </p>
            <div className="sign" data-r="">Shuchi Ayurveda · Ahmedabad, India</div>
          </div>
        </section>

        <section className="section light" id="about">
          <div className="wrap">
            <div className="about-top">
              <div className="about-lead">
                <span className="eyebrow" data-r="">Shuchi Ayurveda</span>
                <h2 className="display" data-r="">
                  Authentic wellness with deep-rooted <em>Ayurvedic wisdom</em>
                </h2>
                <p className="lead" data-r="">
                  A remarkable legacy, long associated with Ayurveda and unwavering credibility — crafting pure herbal and nutraceutical formulations for all ages.
                </p>
                <div className="about-actions" data-r="">
                  <div className="btns">
                    <a className="btn dark" href="/about">
                      Our story <Arrow />
                    </a>
                    <a className="btn ghost" href="/products">
                      Explore collection
                    </a>
                  </div>
                  <svg className="about-seal" viewBox="0 0 120 120" aria-hidden="true">
                    <defs>
                      <path id="aseal" d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0" />
                    </defs>
                    <text>
                      <textPath href="#aseal">SHUCHI AYURVEDA ✦ PURE RASAYANA ✦ </textPath>
                    </text>
                    <circle cx="60" cy="60" r="22" fill="none" stroke="rgba(154,118,48,.45)" strokeWidth="1" />
                    <text x="60" y="65" textAnchor="middle" className="aseal-n">
                      10+
                    </text>
                  </svg>
                </div>
              </div>
              <div className="about-dossier" id="about-dossier" data-r="">
                {DOSSIER.map(([h, body], i) => (
                  <button key={h} className={`dos-row${i === 0 ? " on" : ""}`} type="button" data-dos={i} aria-expanded={i === 0 ? "true" : "false"}>
                    <div className="dos-head">
                      <span className="dos-n">0{i + 1}</span>
                      <h3>{h}</h3>
                      <span className="dos-plus" aria-hidden="true"></span>
                    </div>
                    <div className="dos-body">
                      <p>{body}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
            <figure className="lineup-stage" data-r="">
              <div className="lineup-frame">
                <img src="/assets/img/lineup.webp" alt="The complete Shuchi Ayurveda range — Heartiva, Fitova, Hairnova, Urotiva, Shenity and Manthrill" loading="lazy" />
              </div>
              <figcaption className="lineup-bar">
                <span><b>10+ Years</b> of Ayurvedic Excellence</span>
                <span><b>6 Formulations</b> · Heart to Hair</span>
                <span><b>GMP &amp; ISO</b> Certified Craft</span>
              </figcaption>
            </figure>
            <Stats />
          </div>
        </section>

        <section className="section" id="concerns">
          <div className="wrap">
            <span className="eyebrow" data-r="">Shop by concern</span>
            <h2 className="display" data-r="">
              Find the formulation <em>made for you</em>
            </h2>
            <p className="lead" data-r="">
              From cardiac health to urinary wellness, weight management, and vitality — complete holistic solutions for your wellness journey.
            </p>
            <div className="concerns">
              {PRODUCTS.map((p, i) => (
                <a key={p.id} className="concern" href={href(p)} style={tint(p)} data-r="">
                  <span className="n">0{i + 1}</span>
                  <h3>{CONCERN[p.id]}</h3>
                  <span className="pn">
                    Formulation<b>{p.name}</b>
                  </span>
                  <span className="go">
                    <Arrow />
                  </span>
                  <img src={img(p)} alt="" loading="lazy" />
                </a>
              ))}
            </div>
          </div>
        </section>

        <section className="section wheel-sec" id="range">
          <div className="glow"></div>
          <div className="wrap wheel-grid">
            <div>
              <span className="eyebrow" data-r="">Our Ayurvedic Products</span>
              <h2 className="display" data-r="">
                Six formulations. One <em>circle of care.</em>
              </h2>
              <div className="w-copy" data-r="">
                {PRODUCTS.map((p) => (
                  <div key={p.id} className="w-panel">
                    <span className="cat">{p.cat}</span>
                    <h3>{p.name}</h3>
                    <p>{p.tagline}</p>
                    <ul className="chips">
                      <li>{p.pack}</li>
                      <li>{p.hl[0]}</li>
                    </ul>
                    <div className="btns">
                      <a className="btn" href={href(p)}>
                        View formulation <Arrow />
                      </a>
                      <button className="btn ghost" type="button" data-qv={p.id}>
                        Quick view
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="w-ctrl" data-r="">
                <button className="arrow w-prev" aria-label="Previous product">
                  <ArrowLeft />
                </button>
                <button className="arrow w-next" aria-label="Next product">
                  <Arrow />
                </button>
                <span className="count">
                  <b>01</b> / 0{PRODUCTS.length}
                </span>
              </div>
            </div>
            <div className="wheel" data-r="">
              <div className="orbit"></div>
              <div className="w-center">
                {PRODUCTS.map((p) => (
                  <img key={p.id} src={img(p)} alt={p.name} loading="lazy" />
                ))}
              </div>
              <div className="w-ring">
                {PRODUCTS.map((p, i) => (
                  <button key={p.id} className="w-item" style={{ "--a": `${i * 60}deg`, ...tint(p) } as CSSProperties} data-c={p.c1} aria-label={p.name}>
                    <span>
                      <img src={img(p)} alt="" loading="lazy" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section light proc-sec" id="process">
          <div className="wrap">
            <div className="proc-head">
              <div>
                <span className="eyebrow" data-r="">From herb to bottle</span>
                <h2 className="display" data-r="">
                  Purity, at <em>every step</em>
                </h2>
              </div>
              <div className="proc-intro" data-r="">
                <p className="lead">How every Shuchi Ayurveda formulation travels from the field to your daily ritual.</p>
                <div className="proc-pager">
                  <span className="proc-count">
                    <b>01</b> / 0{PROCESS.length}
                  </span>
                  <div className="proc-arrows">
                    <button type="button" data-proc-dir="-1" aria-label="Previous stage">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M19 12H5m6-6-6 6 6 6" /></svg>
                    </button>
                    <button type="button" data-proc-dir="1" aria-label="Next stage">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12h14m-6-6 6 6-6 6" /></svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>
            <Process />
          </div>
        </section>

        <section className="section film" id="film">
          <div className="wrap film-grid">
            <div>
              <span className="eyebrow" data-r="">The Shuchi film</span>
              <h2 className="display" data-r="">
                Six formulations, <em>in motion</em>
              </h2>
              <p className="lead" data-r="">
                Introducing the Shuchi Ayurveda range — Hairnova, Urotiva, Fitova, Shenity, Heartiva and more. Watch the story behind every bottle.
              </p>
              <div className="btns" data-r="">
                <a className="btn" href="/products">
                  Explore the range <Arrow />
                </a>
                <a className="btn ghost" href="https://www.youtube.com/@ShuchiAyurveda.Official" target="_blank" rel="noopener">
                  More on YouTube
                </a>
              </div>
            </div>
            <div className="film-frame" data-r="">
              <svg className="rot" viewBox="0 0 132 132" aria-hidden="true">
                <defs>
                  <path id="circ" d="M66 66m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" />
                </defs>
                <text>
                  <textPath href="#circ">SHUCHI AYURVEDA ✦ WATCH THE FILM ✦ </textPath>
                </text>
              </svg>
              <div className="v">
                <video src="/assets/video/film.mp4" poster="/assets/video/film-poster.jpg" muted loop playsInline preload="none"></video>
                <button className="snd" type="button">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M4 9v6h4l5 4V5L8 9H4Zm12.500 3a4 4 0 0 0-2.500-3.700v7.400a4 4 0 0 0 2.500-3.700Z" />
                  </svg>
                  <span>Play with sound</span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section className="section light herbs" id="herbs">
          <div className="wrap">
            <div className="herb-head">
              <div>
                <span className="eyebrow" data-r="">The herbs behind the formulas</span>
                <h2 className="display" data-r="">
                  Authentic botanicals, <em>precise roles</em>
                </h2>
              </div>
              <p className="lead" data-r="">
                Every herb is chosen for a specific Ayurvedic action. Here is what each one does, and the formulations it powers.
              </p>
            </div>
            <HerbLedger herbs={herbs} />
          </div>
        </section>

        <section className="section why-sec" id="why">
          <div className="wrap">
            <div className="why-head">
              <div>
                <span className="eyebrow" data-r="">Why Choose Shuchi Ayurveda</span>
                <h2 className="display" data-r="">
                  Ancient Ayurvedic wisdom, <em>modern wellness</em>
                </h2>
              </div>
              <div data-r="">
                <p className="lead">Experience the perfect blend of ancient Ayurvedic wisdom and modern wellness.</p>
                <a className="why-story" href="/about">
                  Read our story <Arrow />
                </a>
              </div>
            </div>
            <WhyBridge />
            <div className="trust-row">
              {CERTS.map(([mark, name, sub], i) => (
                <div key={mark} className="trust-item" data-r="" style={delay(i * 0.05)}>
                  <span className="trust-mark">
                    <CertMark mark={mark} />
                  </span>
                  <div>
                    <b>{name}</b>
                    <small>{sub}</small>
                  </div>
                </div>
              ))}
            </div>
            <p className="fine" data-r="">
              AYUSH licence and vegetarian certification apply to select formulations — see each product page for details.
            </p>
          </div>
        </section>

        <section className="section light" id="testimonials" aria-labelledby="testimonials-title">
          <div className="wrap">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-7 border-b border-forest-ink/15 pb-[clamp(28px,3.5vw,44px)]">
              <div>
                <span className="eyebrow" data-r="">Testimonials</span>
                <h2 className="display" id="testimonials-title" data-r="">
                  Trusted by <em>{REVIEW_SUMMARY.customers}</em> wellness seekers
                </h2>
              </div>
              <div className="flex items-center gap-5" data-r="">
                <span className="font-disp text-[clamp(46px,4.6vw,64px)] leading-none font-medium text-forest">{REVIEW_SUMMARY.rating.toFixed(1)}</span>
                <span className="flex flex-col gap-[9px] border-l border-forest-ink/15 pl-5">
                  <Stars value={REVIEW_SUMMARY.rating} outOf={REVIEW_SUMMARY.outOf} size={19} className="text-[#b8892f]" />
                  <span className="text-[11.5px] font-semibold tracking-[.18em] text-sage uppercase">
                    Out of {REVIEW_SUMMARY.outOf} · {REVIEW_SUMMARY.label}
                  </span>
                </span>
              </div>
            </div>
            <Reviews reviews={reviews} shareHref={shareHref} storeHref={STORE} />
          </div>
        </section>

        <section className="section" id="buy">
          <div className="wrap buy">
            <div>
              <span className="eyebrow" data-r="">Where to buy</span>
              <h2 className="display" data-r="" style={{ fontSize: "clamp(26px,3vw,40px)" }}>
                Just a click away <em>on Amazon</em>
              </h2>
            </div>
            <a className="shop" href={STORE} target="_blank" rel="noopener" data-r="">
              <small>Available now</small>
              <b>Amazon</b>
              <span>
                Shop now <Arrow />
              </span>
            </a>
            <div className="shop" data-r="" style={delay(0.08)}>
              <small>Coming soon</small>
              <b>Flipkart</b>
              <span>Launching soon</span>
            </div>
            <div className="shop" data-r="" style={delay(0.16)}>
              <small>Coming soon</small>
              <b>JioMart</b>
              <span>Launching soon</span>
            </div>
          </div>
        </section>

        <section className="section light" id="faq">
          <div className="wrap faq-grid">
            <div>
              <span className="eyebrow" data-r="">FAQ</span>
              <h2 className="display" data-r="">
                Frequently asked <em>questions</em>
              </h2>
              <p className="lead" data-r="">
                Have a question that&apos;s not answered here? Reach out to us via WhatsApp or email — we&apos;re always happy to assist you.
              </p>
              <div className="btns" data-r="">
                <a className="btn ghost" href="/contact">
                  Contact us
                </a>
              </div>
            </div>
            <div data-r="">
              <Faq items={FAQS} />
            </div>
          </div>
        </section>
        <Cta />
      </main>
    </Shell>
  );
}
