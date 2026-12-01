import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/site-url";

// /robots.txt — everything can be indexed except the internal styleguide.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/*/styleguide" },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
