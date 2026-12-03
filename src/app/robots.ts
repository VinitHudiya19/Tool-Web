import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo/schema";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/admin/", "/staging/"],
    },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
