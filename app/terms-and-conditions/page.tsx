import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

const title = "Terms & Conditions";

export const metadata: Metadata = {
  title: `${title} | Shuchi Ayurveda`,
  description: `${title} for Shuchi Ayurveda.`,
  alternates: { canonical: "/terms-and-conditions" },
};

export default function Page() {
  return <LegalPage slug="terms-and-conditions" title={title} />;
}
