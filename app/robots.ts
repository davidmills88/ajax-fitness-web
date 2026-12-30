import type { MetadataRoute } from "next";
import { isLiveSite } from "@/lib/live";

export default function robots(): MetadataRoute.Robots {
  if (!isLiveSite) {
    return { rules: { userAgent: "*", disallow: "/" } };
  }

  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: "https://ajaxfitnessaspen.com/sitemap.xml",
  };
}
