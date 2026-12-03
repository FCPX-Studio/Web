import type { MetadataRoute } from "next";
import { site } from "@/config/site";

/** /robots.txt : tout est ouvert sauf l'API et les pages privées (commandes, reel-lab). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/order/", "/*/reel-lab"],
    },
    sitemap: `${site.url.replace(/\/$/, "")}/sitemap.xml`,
  };
}
