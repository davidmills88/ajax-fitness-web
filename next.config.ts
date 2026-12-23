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
  // Old blog posts: no blog on the new site yet.
  "/blog": "/",
  "/the-power-of-the-quiet-season": "/",
  "/bridging-the-gap-why-small-group-strength-training-is-the-future-for-women": "/",
  "/progressive-overload-simplified-how-women-actually-get-stronger": "/",
  "/from-cardio-queens-to-confident-lifters-the-shift-in-womens-fitness": "/",
  "/beyond-aesthetics-how-strength-training-rewrites-womens-hormonal-story": "/",
  "/training-for-longevity-how-exercise-can-lower-your-biological-age": "/",
  "/why-strength-isnt-just-for-men-5-reasons-every-woman-should-lift-weights": "/",
  "/i-thought-i-was-healthy-until-my-blood-test-said-otherwise": "/",
  "/the-mouse-utopia-when-comfort-destroys-a-society": "/",
  "/10-outdoor-workouts-in-aspen-youll-actually-look-forward-to": "/",
  "/how-to-choose-a-personal-trainer-in-aspen": "/",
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
