import type { Metadata } from "next";
import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import Shell from "@/components/Shell";
import { WA } from "@/lib/data";

const title = "Contact | Shuchi Ayurveda";
const description = "Reach out for product queries, partnerships, or general guidance. We respond within one business day.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/contact" },
  openGraph: { title, description, images: ["/assets/img/lineup.webp"] },
};

const Ic = ({ children }: { children: ReactNode }) => (
  <span className="ic">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  </span>
);

export default function ContactPage() {
  return (
    <Shell active="Contact">
      <main>
        <section className="phero simple">
          <div className="wrap">
            <span className="eyebrow" data-r="">Contact us</span>
            <h1 data-r="">We’d love to hear from you</h1>
            <p className="lead" data-r="">
              Reach out for appointments, product queries, partnerships, or general guidance. We respond within one business day.
            </p>
          </div>
        </section>
        <section className="section light">
          <div className="wrap cgrid">
            <div className="cinfo">
              <div className="ci" data-r="">
                <Ic>
                  <path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21Z" />
                  <circle cx="12" cy="9.500" r="2.500" />
                </Ic>
                <span>
                  <small>Visit</small>
                  <b>Titanium City Center Mall, Jodhpur Village, Ahmedabad, Gujarat 380058</b>
                </span>
              </div>
              <a href="tel:+919998854848" data-r="">
                <Ic>
                  <path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
                </Ic>
                <span>
                  <small>Call</small>
                  <b>+91 99988 54848</b>
                </span>
              </a>
              <a href={WA} target="_blank" rel="noopener" data-r="">
                <Ic>
                  <path d="M4 20l1.300-4A8 8 0 1 1 8 18.700L4 20Z" />
                </Ic>
                <span>
                  <small>WhatsApp</small>
                  <b>Message our desk</b>
                </span>
              </a>
              <a href="mailto:info@shuchiayurveda.com" data-r="">
                <Ic>
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="M3 7l9 6 9-6" />
                </Ic>
                <span>
                  <small>Email</small>
                  <b>info@shuchiayurveda.com</b>
                </span>
              </a>
            </div>
            <ContactForm whatsapp={WA} />
          </div>
        </section>
      </main>
    </Shell>
  );
}
