import { site } from "@/lib/site";

/**
 * True only on the real public site. Preview builds and the project's
 * vercel.app address stay out of search engines.
 *
 * It turns on by itself once the Vercel project's production domain is
 * ajaxfitnessaspen.com (with or without www). SITE_LIVE=1 forces it on.
 */
export const isLiveSite =
  process.env.SITE_LIVE === "1" ||
  (process.env.VERCEL_ENV === "production" &&
    (process.env.VERCEL_PROJECT_PRODUCTION_URL ?? "").endsWith(site.domain));
