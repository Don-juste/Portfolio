import type { MetadataRoute } from "next";

import { urlAbsolue } from "@/lib/site";

// Tout est public : moteurs de recherche et IA peuvent lire le site.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/" }],
    sitemap: urlAbsolue("/sitemap.xml"),
  };
}
