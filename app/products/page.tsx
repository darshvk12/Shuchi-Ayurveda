import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { Cta, ProductCard } from "@/components/blocks";
import { PRODUCTS } from "@/lib/data";

const title = "Our Products | Shuchi Ayurveda";
const description =
  "Explore doctor-crafted rasayana lines for heart, kidney, women's health, metabolic balance, hair vitality, and more.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/products" },
  openGraph: { title, description, images: ["/assets/img/lineup.webp"] },
};

export default function ProductsPage() {
  return (
    <Shell active="Products">
      <main>
        <section className="phero simple">
          <div className="wrap">
            <span className="eyebrow" data-r="">Our Products</span>
            <h1 data-r="">Our Formulation Studio</h1>
            <p className="lead" data-r="">
              Explore doctor-crafted rasayana lines for heart, kidney, women&apos;s health, metabolic balance, hair vitality, and more. Filter by format, inspect any bottle in Quick View, or compare up to three formulations side-by-side.
            </p>
            <ul className="chips" data-r="" style={{ justifyContent: "center" }}>
              <li>Clinical-grade herbs</li>
              <li>Transparent sourcing</li>
              <li>GMP · ISO certified</li>
            </ul>
          </div>
        </section>
        <section className="section light" style={{ paddingTop: "clamp(40px,5vw,70px)" }}>
          <div className="wrap">
            <div className="phead">
              <div>
                <span className="eyebrow" data-r="">The Collection</span>
                <h2 className="display" data-r="">
                  Authentic Ayurvedic <em>formulations</em>
                </h2>
              </div>
              <div className="pbar" data-r="">
                <div className="pfilters" role="group" aria-label="Filter formulations by format">
                  <button type="button" data-filter="all" aria-pressed="true">All <span>(6)</span></button>
                  <button type="button" data-filter="combo" aria-pressed="false">Daily Combos <span>(2)</span></button>
                  <button type="button" data-filter="syrup" aria-pressed="false">Herbal Syrups <span>(2)</span></button>
                  <button type="button" data-filter="single" aria-pressed="false">Capsules &amp; Oils <span>(2)</span></button>
                </div>
                <button className="cmp-open" type="button" id="cmp-open-top" disabled>
                  Compare (<b id="cmp-count">0</b>/3)
                </button>
              </div>
            </div>
            <div className="pgrid" id="pgrid">
              {PRODUCTS.map((p) => (
                <ProductCard key={p.id} p={p} compare />
              ))}
            </div>
          </div>
        </section>
        <div className="cmp-tray" id="cmp-tray" hidden>
          <div className="cmp-tray-in">
            <span className="cmp-tray-txt" id="cmp-tray-txt">Select 2–3 formulations to compare</span>
            <div className="cmp-tray-btns">
              <button className="btn" type="button" id="cmp-go" disabled>Compare now</button>
              <button className="btn ghost" type="button" id="cmp-clear">Clear</button>
            </div>
          </div>
        </div>
        <Cta />
      </main>
    </Shell>
  );
}
