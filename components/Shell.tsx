import type { ReactNode } from "react";
import { PAGES, PRODUCTS, SOCIAL, STORE, WA, href } from "@/lib/data";
import { Arrow, WhatsAppIcon } from "./icons";

function Nav({ active }: { active?: string }) {
  return (
    <>
      <header className="nav">
        <div className="wrap">
          <a className="brand" href="/" aria-label="Shuchi Ayurveda home">
            <img src="/assets/img/logo-light.png" alt="Shuchi Ayurveda" />
          </a>
          <nav className="links" aria-label="Primary">
            {PAGES.map(([name, to]) => (
              <a key={to} href={to} aria-current={name === active ? "page" : undefined}>
                {name}
              </a>
            ))}
          </nav>
          <a className="btn" href={STORE} target="_blank" rel="noopener">
            Shop on Amazon <Arrow />
          </a>
          <button className="burger" aria-label="Menu" aria-expanded="false">
            <i></i>
            <i></i>
          </button>
        </div>
      </header>
      <div className="mmenu">
        {PAGES.map(([name, to]) => (
          <a key={to} href={to}>
            {name}
          </a>
        ))}
        <a className="sm" href={STORE} target="_blank" rel="noopener">
          Shop on Amazon →
        </a>
        <a className="sm" href={WA} target="_blank" rel="noopener">
          WhatsApp us →
        </a>
      </div>
    </>
  );
}

function Footer() {
  return (
    <>
      <footer className="footer">
        <div className="wrap">
          <div className="fgrid">
            <div>
              <a className="brand" href="/" aria-label="Shuchi Ayurveda home">
                <img src="/assets/img/logo-light.png" alt="Shuchi Ayurveda" />
              </a>
              <p>A remarkable legacy, long associated with Ayurveda and credibility.</p>
              <div className="social">
                {SOCIAL.map(([name, url, icon]) => (
                  <a key={name} href={url} target="_blank" rel="noopener" aria-label={name} dangerouslySetInnerHTML={{ __html: icon }} />
                ))}
              </div>
            </div>
            <div>
              <h4>Products</h4>
              <ul>
                {PRODUCTS.map((p) => (
                  <li key={p.id}>
                    <a href={href(p)}>{p.name}</a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href="/about">About Us</a></li>
                <li><a href="/products">Our Products</a></li>
                <li><a href="/contact">Contact</a></li>
                <li><a href="/terms-and-conditions">Terms &amp; Conditions</a></li>
                <li><a href="/privacy-policy">Privacy Policy</a></li>
              </ul>
            </div>
            <div>
              <h4>Reach Us</h4>
              <ul>
                <li>Titanium City Center Mall, Jodhpur Village, Ahmedabad, Gujarat 380058</li>
                <li><a href="tel:+919998854848">+91 99988 54848</a></li>
                <li><a href="mailto:info@shuchiayurveda.com">info@shuchiayurveda.com</a></li>
              </ul>
            </div>
          </div>
          <div className="fbot">
            <span>© {new Date().getFullYear()} Shuchi Ayurveda. All Rights Reserved.</span>
            <span>GMP · ISO certified · 100% natural</span>
          </div>
        </div>
        <div className="fword" aria-hidden="true">
          <span data-fit=".96" data-maxh=".4">SHUCHI AYURVEDA</span>
        </div>
      </footer>
      <a className="wa" href={WA} target="_blank" rel="noopener" aria-label="Chat on WhatsApp">
        <WhatsAppIcon />
      </a>
      <div className="sa-modal" id="sa-modal" hidden role="dialog" aria-modal="true" aria-labelledby="sa-modal-title">
        <div className="sa-modal-bg" data-modal-close=""></div>
        <div className="sa-modal-box">
          <button className="sa-modal-x" type="button" data-modal-close="" aria-label="Close">
            ×
          </button>
          <div className="sa-modal-body" id="sa-modal-body"></div>
        </div>
      </div>
    </>
  );
}

/** Page chrome: navigation, mobile menu, footer, WhatsApp button and the shared modal. */
export default function Shell({ active, before, children }: { active?: string; before?: ReactNode; children: ReactNode }) {
  return (
    <>
      {before}
      <Nav active={active} />
      {children}
      <Footer />
    </>
  );
}
