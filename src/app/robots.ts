import type { MetadataRoute } from "next";
import { indexable, origin } from "@/data/seo";

export default function robots(): MetadataRoute.Robots {
  if (!indexable) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/" }, sitemap: origin + "/sitemap.xml" };
}
