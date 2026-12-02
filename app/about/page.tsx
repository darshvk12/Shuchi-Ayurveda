import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { Cta, Marquee, Stats, delay } from "@/components/blocks";
import { Arrow } from "@/components/icons";
import { pad2 } from "@/lib/data";

const title = "About Us | Shuchi Ayurveda";
const description =
  "Shuchi Ayurveda is a trusted Ayurvedic wellness brand that seamlessly blends ancient Ayurvedic wisdom with modern science.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/about" },
  openGraph: { title, description, images: ["/assets/img/lineup.webp"] },
};

const mt20 = { marginTop: 20 };

const PROMISES: [string, string][] = [
  ["Pure Ingredients", "Only the finest natural ingredients sourced from trusted suppliers across India."],
  ["Quality Certified", "GMP and ISO certified manufacturing facilities ensuring the highest standards."],
  ["Holistic Approach", "Comprehensive wellness solutions for mind, body, and lifestyle balance."],
];

export default function AboutPage() {
  return (
    <Shell active="About">
      <main>
        <section className="phero simple">
          <div className="wrap">
            <span className="eyebrow" data-r="">Our Story</span>
            <h1 data-r="">Welcome to Shuchi Ayurveda</h1>
            <p className="lead" data-r="">
              Shuchi Ayurveda is a trusted Ayurvedic wellness brand that seamlessly blends ancient Ayurvedic wisdom with modern science. We focus on purity, natural ingredients, and holistic healing to provide authentic wellness solutions.
            </p>
            <div className="btns" data-r="">
              <a className="btn" href="/products">
                Explore products <Arrow />
              </a>
              <a className="btn ghost" href="/contact">
                Contact us
              </a>
            </div>
          </div>
        </section>
        <Marquee words={["100% Pure & Safe", "GMP · ISO Certified", "Authentic Ayurvedic Formulations", "Holistic Wellness Approach"]} />
        <section className="section light">
          <div className="wrap">
            <div className="about-top">
              <div>
                <span className="eyebrow" data-r="">Our Commitment</span>
                <h2 className="display" data-r="">
                  Purity in every bottle, <em>wisdom in every herb</em>
                </h2>
                <p className="lead" data-r="">
                  Our products are crafted with the finest natural ingredients, ensuring that every formulation maintains the highest standards of purity while delivering effective results for your overall well-being.
                </p>
              </div>
              <div className="heritage-copy" data-r="">
                <p>
                  We believe in the power of nature and the wisdom of ancient Ayurvedic practices, combined with modern scientific validation. Every product undergoes rigorous quality checks and is manufactured in GMP and ISO certified facilities, ensuring safety, efficacy, and authenticity in every bottle.
                </p>
                <p style={{ marginTop: 16 }}>
                  At Shuchi Ayurveda, we are committed to restoring the body&apos;s natural intelligence through Rasayana principles, holistic product design, and transparent education. Our vision is to make authentic Ayurveda accessible without compromising purity.
                </p>
              </div>
            </div>
            <figure className="lineup-stage" data-r="">
              <div className="lineup-frame">
                <img src="/assets/img/lineup.webp" alt="The Shuchi Ayurveda product range" loading="lazy" />
              </div>
              <figcaption className="lineup-bar">
                <span><b>GMP &amp; ISO</b> Certified Facilities</span>
                <span><b>100% Natural</b> Classical Herbs</span>
                <span><b>15K+</b> Happy Customers</span>
              </figcaption>
            </figure>
            <Stats />
          </div>
        </section>
        <section className="section">
          <div className="wrap">
            <div className="center">
              <span className="eyebrow" data-r="">Our Purpose</span>
              <h2 className="display" data-r="">
                Vision &amp; <em>Mission</em>
              </h2>
              <p className="lead" data-r="">
                Guided by classical Ayurvedic wisdom and modern wellness principles, we strive to bring authentic healing to every household.
              </p>
            </div>
            <div className="pillars" style={{ gridTemplateColumns: "repeat(auto-fit,minmax(min(300px,100%),1fr))" }}>
              <article className="pillar" data-r="">
                <span className="n">Vision</span>
                <h3 style={mt20}>Our Vision</h3>
                <p>
                  To bring Ayurveda in a modern, accessible form for every household, helping people achieve wellness naturally. We envision a world where traditional wisdom and modern science work together to create holistic health solutions.
                </p>
              </article>
              <article className="pillar" data-r="" style={delay(0.1)}>
                <span className="n">Mission</span>
                <h3 style={mt20}>Our Mission</h3>
                <p>
                  To create safe, effective, and research-based Ayurvedic products that solve real lifestyle health challenges. We are committed to maintaining the highest standards of quality, purity, and authenticity in everything we do.
                </p>
              </article>
            </div>
          </div>
        </section>
        <section className="section light">
          <div className="wrap">
            <div className="center">
              <span className="eyebrow" data-r="">Why Choose Us</span>
              <h2 className="display" data-r="">
                What makes us <em>different</em>
              </h2>
              <p className="lead" data-r="">
                We combine ancient wisdom with modern science to deliver authentic Ayurvedic wellness solutions.
              </p>
            </div>
            <div className="pillars">
              <article className="pillar" data-r="">
                <span className="n">01</span>
                <h3 style={mt20}>100% Pure &amp; Safe</h3>
                <p>100% Ayurvedic and safe ingredients with a holistic healing approach that ensures your wellness journey is natural and effective.</p>
              </article>
              <article className="pillar" data-r="" style={delay(0.1)}>
                <span className="n">02</span>
                <h3 style={mt20}>Tradition Meets Modern Science</h3>
                <p>Blending ancient Ayurvedic wisdom with modern research for effective results that work in today&apos;s lifestyle.</p>
              </article>
              <article className="pillar" data-r="" style={delay(0.2)}>
                <span className="n">03</span>
                <h3 style={mt20}>Complete Lifestyle Balance</h3>
                <p>Herbal supplements that address mind, body, and lifestyle balance for comprehensive wellness and vitality.</p>
              </article>
            </div>
            <div className="pillars" style={mt20}>
              {PROMISES.map(([label, body], i) => (
                <article key={label} className="pillar" data-r="" style={i ? delay(i * 0.1) : undefined}>
                  <span className="n">{pad2(i + 4)}</span>
                  <h3 style={mt20}>{label}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
        <Cta />
      </main>
    </Shell>
  );
}
