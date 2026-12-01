import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const title = "Privacy Policy";

export const metadata: Metadata = {
  title: `${title} | Shuchi Ayurveda`,
  description: `${title} for Shuchi Ayurveda.`,
  alternates: { canonical: "/privacy-policy" },
};

export default function Page() {
  return <LegalPage slug="privacy-policy" title={title} />;
}
