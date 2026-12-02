import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import LegacyScripts from "@/components/LegacyScripts";
import { LeafDefs } from "@/components/icons";
import { SITE_URL, catalog } from "@/lib/data";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Shuchi Ayurveda | Authentic Ayurvedic Wellness",
  description:
    "Authentic wellness with deep-rooted Ayurvedic wisdom and unwavering credibility. GMP & ISO certified herbal formulations for heart, kidney, metabolism, vitality, women's wellness and hair.",
  icons: { icon: "/assets/img/logo.png" },
  openGraph: { siteName: "Shuchi Ayurveda", type: "website", images: ["/assets/img/lineup.webp"] },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#123325",
};

// Runs before first paint: enables JS-only reveal styles and the page-arrival transition.
const BOOT = `(function(d){d.classList.add('js');try{if(sessionStorage.getItem('sa-pt')){sessionStorage.removeItem('sa-pt');d.classList.add('arriving')}}catch(e){}})(document.documentElement)`;

// The original design system is served as-is (no build-time CSS rewriting) inside the
// `legacy` cascade layer, so it renders exactly as authored and Tailwind utilities win over it.
const LEGACY_CSS = `@layer theme, legacy, components, utilities;@import url("/assets/css/style.css?v=12") layer(legacy);@import url("/assets/css/fx.css?v=20") layer(legacy);`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=Cormorant+Garamond:ital,wght@0,500;1,500;1,600&family=Manrope:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link rel="preload" as="style" href="/assets/css/style.css?v=12" />
        <link rel="preload" as="style" href="/assets/css/fx.css?v=20" />
        <style dangerouslySetInnerHTML={{ __html: LEGACY_CSS }} />
        <script dangerouslySetInnerHTML={{ __html: BOOT }} />
      </head>
      <body suppressHydrationWarning>
        <div className="pt" aria-hidden="true">
          <img src="/assets/img/logo-mark.png" alt="" />
        </div>
        <div className="progress" aria-hidden="true"></div>
        <LeafDefs />
        {children}
        <LegacyScripts catalog={catalog()} />
      </body>
    </html>
  );
}
