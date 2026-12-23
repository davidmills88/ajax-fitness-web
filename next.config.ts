import type { NextConfig } from "next";

/** Old WordPress addresses, from the live site's sitemap (12/23/2026). */
const oldPages: Record<string, string> = {
  "/about": "/personal-training#trainers",
  "/get-a-membership": "/pricing",
  "/drop-in": "/pricing",
  "/always-open": "/hours",
  "/gym-info": "/hours",
  "/recovery-room": "/recovery",
  "/fitness-testing": "/personal-training",
  "/sports-performance": "/personal-training",
  "/semi-private-training": "/personal-training",
  "/online-training": "/personal-training",
  "/nutrition": "/personal-training",
  "/free-intro": "/tour",
  "/free-intro-nutrition": "/contact",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(oldPages).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
