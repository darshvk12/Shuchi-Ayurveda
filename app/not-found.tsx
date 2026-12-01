import type { Metadata } from "next";
import Shell from "@/components/Shell";
import { Arrow } from "@/components/icons";

export const metadata: Metadata = {
  title: "Page Not Found | Shuchi Ayurveda",
  description: "The page you are looking for could not be found.",
};

export default function NotFound() {
  return (
    <Shell>
      <main>
        <section className="phero simple" style={{ minHeight: "76svh" }}>
          <div className="wrap">
            <span className="eyebrow" data-r="">404 · Page Not Found</span>
            <h1 data-r="">Return to balance</h1>
            <p className="lead" data-r="">
              The page you requested could not be found. Explore our classical Ayurvedic formulations or return to the homepage.
            </p>
            <div className="btns" data-r="">
              <a className="btn" href="/">
                Back to home <Arrow />
              </a>
              <a className="btn ghost" href="/products">
                Explore products
              </a>
            </div>
          </div>
        </section>
      </main>
    </Shell>
  );
}
