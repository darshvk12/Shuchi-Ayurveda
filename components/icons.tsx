import type { CSSProperties } from "react";

export const Arrow = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 12h16M14 6l6 6-6 6" />
  </svg>
);

export const ArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 12H4M10 6l-6 6 6 6" />
  </svg>
);

export const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.200 8.200 0 0 1-4.200-1.150l-.3-.18-3 .78.800-2.900-.2-.3A8.200 8.200 0 1 1 12 20.200Zm4.500-6.100c-.25-.12-1.460-.72-1.690-.800-.23-.080-.390-.120-.560.120-.160.250-.640.800-.780.970-.140.160-.290.180-.530.060a6.700 6.700 0 0 1-1.980-1.220 7.400 7.400 0 0 1-1.370-1.700c-.140-.250-.020-.380.110-.500.110-.110.250-.290.370-.430.120-.140.160-.250.250-.410.080-.160.040-.310-.020-.430-.060-.120-.560-1.340-.760-1.840-.200-.480-.410-.420-.560-.420h-.480a.920.920 0 0 0-.660.310 2.800 2.800 0 0 0-.870 2.070c0 1.220.890 2.400 1.010 2.560.120.160 1.750 2.670 4.230 3.740.590.260 1.050.410 1.410.520.590.190 1.130.160 1.560.100.480-.070 1.460-.600 1.670-1.170.210-.580.210-1.070.140-1.170-.060-.110-.220-.170-.470-.290Z" />
  </svg>
);

/** Shared SVG symbols (#leaf, #sprig) referenced with <use> across the site. */
export const LeafDefs = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <defs>
      <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="currentColor" stopOpacity=".95" />
        <stop offset="1" stopColor="currentColor" stopOpacity=".45" />
      </linearGradient>
      <symbol id="leaf" viewBox="0 0 100 150">
        <path fill="url(#lg)" d="M50 3C86 34 96 86 50 147 4 86 14 34 50 3Z" />
        <path
          d="M50 14v126M50 52l20-16M50 52 30 36M50 80l24-18M50 80 26 62M50 108l18-14M50 108 32 94"
          fill="none"
          stroke="rgba(0,0,0,.22)"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </symbol>
      <symbol id="sprig" viewBox="0 0 120 150">
        <path d="M60 148C58 100 62 60 60 6" fill="none" stroke="currentColor" strokeOpacity=".7" strokeWidth="2.4" strokeLinecap="round" />
        <g fill="url(#lg)">
          <path d="M60 30C40 22 26 30 20 44c16 6 32 2 40-14Z" />
          <path d="M60 30c20-8 34 0 40 14-16 6-32 2-40-14Z" />
          <path d="M60 66C38 58 22 66 14 82c18 6 36 2 46-16Z" />
          <path d="M60 66c22-8 38 0 46 16-18 6-36 2-46-16Z" />
          <path d="M60 102C42 96 28 102 22 116c14 5 30 2 38-14Z" />
          <path d="M60 102c18-6 32 0 38 14-14 5-30 2-38-14Z" />
          <path d="M60 4c-8 8-8 18 0 26 8-8 8-18 0-26Z" />
        </g>
      </symbol>
    </defs>
  </svg>
);

/** A floating decorative leaf/sprig, positioned and animated through CSS variables. */
export function Leaf({ kind, x, y, s, r, i }: { kind: "leaf" | "sprig"; x: string; y: string; s: string; r: number; i: number }) {
  const t = 3.2 + ((i * 37) % 18) / 10;
  const dl = ((i * 13) % 40) / 10;
  const style = { "--x": x, "--y": y, "--s": s, "--r": `${r}deg`, "--t": `${t}s`, "--dl": `-${dl}s` } as CSSProperties;
  return (
    <span className="leaf" style={style}>
      <svg viewBox="0 0 100 150">
        <use href={`#${kind}`} />
      </svg>
    </span>
  );
}

/** Authentic certification emblems for GMP, ISO, AYUSH, Lab Tested, 100% Vegetarian (FSSAI mark), and 100% Natural. */
export function CertMark({ mark }: { mark: string }) {
  switch (mark) {
    case "GMP":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.4" strokeDasharray="3 1.5" />
          <circle cx="24" cy="24" r="17.5" stroke="currentColor" strokeWidth="1.2" />
          <path d="M18 14.5l2 2 4-3.5 4 3.5 2-2" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          <text x="24" y="27.5" textAnchor="middle" fill="currentColor" fontSize="10.5" fontWeight="700" fontFamily="var(--disp)" letterSpacing="0.06em">
            GMP
          </text>
          <text x="24" y="34.5" textAnchor="middle" fill="currentColor" fontSize="4.3" fontWeight="600" letterSpacing="0.16em" opacity=".85">
            CERTIFIED
          </text>
        </svg>
      );
    case "ISO":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="20" stroke="currentColor" strokeWidth="1.4" />
          <ellipse cx="24" cy="24" rx="10" ry="20" stroke="currentColor" strokeWidth="1.1" opacity=".6" />
          <path d="M6 16h36M6 32h36" stroke="currentColor" strokeWidth="1.1" opacity=".6" />
          <rect x="7" y="18" width="34" height="12" rx="2" fill="#123325" stroke="currentColor" strokeWidth="1.2" />
          <text x="24" y="27.2" textAnchor="middle" fill="currentColor" fontSize="10" fontWeight="700" fontFamily="var(--disp)" letterSpacing="0.12em">
            ISO
          </text>
        </svg>
      );
    case "AYUSH":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.3" />
          <path d="M24 10c2.8 4 2.8 8.2 0 11.5-2.8-3.3-2.8-7.5 0-11.5Z" fill="currentColor" opacity=".9" />
          <path d="M24 21.5c-4.5-1.2-7.8-4.2-9-8 4.4-.3 7.6 2 9 8Zm0 0c4.5-1.2 7.8-4.2 9-8-4.4-.3-7.6 2-9 8Z" stroke="currentColor" strokeWidth="1.2" strokeLinejoin="round" />
          <path d="M14 23.5c3.5.5 6.8 0 10-1.5 3.2 1.5 6.5 2 10 1.5" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" opacity=".7" />
          <text x="24" y="33.5" textAnchor="middle" fill="currentColor" fontSize="7.4" fontWeight="700" fontFamily="var(--disp)" letterSpacing="0.1em">
            AYUSH
          </text>
        </svg>
      );
    case "LAB":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.2" opacity=".45" />
          <path d="M19 12h10M21 12v6.5l-7.2 12.6A2.5 2.5 0 0 0 16 34.8h16a2.5 2.5 0 0 0 2.2-3.7L27 18.5V12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M16.5 28h15" stroke="currentColor" strokeWidth="1.2" opacity=".7" />
          <circle cx="21.5" cy="31" r="1.2" fill="currentColor" />
          <circle cx="26" cy="29.8" r="1" fill="currentColor" />
          <path d="M29.5 14l2 2 4-4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "VEG":
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="32" height="32" rx="4" stroke="#34c759" strokeWidth="2.4" />
          <circle cx="24" cy="24" r="9.5" fill="#34c759" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <circle cx="24" cy="24" r="21" stroke="currentColor" strokeWidth="1.2" opacity=".45" />
          <path d="M14 33C14 20 22 13 35 12c-1 13-8 21-21 21Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
          <path d="M14 33c5-5 11-10 17-15" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M24 27c-1-3-1-6 0-9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".75" />
        </svg>
      );
  }
}
