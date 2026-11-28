import type { MetadataRoute } from "next";
import { company, PREVIEW_MODE } from "@/data/company";

export default function robots(): MetadataRoute.Robots {
  return PREVIEW_MODE
    ? { rules: { userAgent: "*", disallow: "/" } }
    : { rules: { userAgent: "*", allow: "/" }, sitemap: `${company.siteUrl}/sitemap.xml` };
}
