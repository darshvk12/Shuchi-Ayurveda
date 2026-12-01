import type { MetadataRoute } from "next";
import { PRODUCTS, SITE_URL } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", "/products", "/about", "/contact", ...PRODUCTS.map((p) => `/${p.file}`), "/privacy-policy", "/terms-and-conditions"];
  return paths.map((p) => ({ url: `${SITE_URL}${p === "/" ? "" : p}` }));
}
