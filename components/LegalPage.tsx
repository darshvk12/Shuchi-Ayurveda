import { readFileSync } from "node:fs";
import path from "node:path";
import Shell from "./Shell";

/** Renders a legal page from the HTML fragment in /content/<slug>.html (read at build time). */
export default function LegalPage({ slug, title }: { slug: string; title: string }) {
  const body = readFileSync(path.join(process.cwd(), "content", `${slug}.html`), "utf8");
  return (
    <Shell>
      <main>
        <section className="phero simple" style={{ minHeight: "44svh" }}>
          <div className="wrap">
            <span className="eyebrow" data-r="">Legal</span>
            <h1 data-r="">{title}</h1>
          </div>
        </section>
        <section className="section light">
          <div className="wrap legal" dangerouslySetInnerHTML={{ __html: body }} />
        </section>
      </main>
    </Shell>
  );
}
