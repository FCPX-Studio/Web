import type { MetadataRoute } from "next";
import { baseUrl } from "@/lib/seo";

/** /robots.txt : tout est ouvert sauf l'API et les pages privées (commandes, reel-lab). */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/*/order/", "/*/reel-lab"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
