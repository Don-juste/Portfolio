import type { MetadataRoute } from "next";

import { urlAbsolue } from "@/lib/site";

// Une seule page : le sitemap la donne à Google avec son adresse complète.
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: urlAbsolue("/"), lastModified: new Date(), changeFrequency: "monthly", priority: 1 }];
}
