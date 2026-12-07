import type { MetadataRoute } from "next";
import { isDemoSite, site } from "@/data/site";

export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: isDemoSite ? undefined : new URL("/sitemap.xml", site.url).href,
  };
}
