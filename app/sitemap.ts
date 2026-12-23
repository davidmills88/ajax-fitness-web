import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://ajaxfitnessaspen.com";
  const paths = [
    "",
    "/hours",
    "/pricing",
    "/visiting",
    "/about",
    "/privacy-policy",
    "/recovery",
    "/personal-training",
    "/contact",
    "/join",
    "/tour",
  ];

  return paths.map((path) => ({
    url: `${base}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "" ? 1 : 0.7,
  }));
}
