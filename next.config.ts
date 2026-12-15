import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    remotePatterns: [
      // Cloudinary media
      { protocol: "https", hostname: "res.cloudinary.com" },
    ],
  },
  async rewrites() {
    // Optional: proxy the API through the Next server to avoid CORS in dev.
    // Enable by setting API_PROXY_TARGET; otherwise the client calls the API directly.
    const target = process.env.API_PROXY_TARGET;
    if (!target) return [];
    return [{ source: "/api/v1/:path*", destination: `${target}/api/v1/:path*` }];
  },

  /**
   * Folds alternate hostnames onto the canonical one.
   *
   * <p>
   * Off unless `SEO_REDIRECT_HOSTS` is set, so merging this branch changes
   * nothing about how any live domain behaves. That is deliberate: a host
   * redirect is the one change here that can take a domain offline if it is
   * wrong, so it ships dormant and is switched on per environment — a preview
   * deployment first, production only once the preview is confirmed.
   * </p>
   *
   * <p>
   * `SEO_REDIRECT_HOSTS` is a comma-separated list of hostnames to send to
   * `SITE_URL`, e.g. `www.megadealersglobal.com,megadealersglobal.com`.
   * </p>
   *
   * <p>
   * `:path*` preserves the full path and Next carries the query string over
   * unless a destination states its own, so `/products/foo?ref=x` lands on the
   * matching page rather than the homepage. Redirecting everything to `/`
   * would throw away every link and ranking signal the old host has.
   * </p>
   */
  async redirects() {
    const hosts = (process.env.SEO_REDIRECT_HOSTS ?? "")
      .split(",")
      .map((host) => host.trim())
      .filter(Boolean);

    if (hosts.length === 0) return [];

    const destination = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.megadealers.store")
      .replace(/\/$/, "");

    return hosts.map((host) => ({
      source: "/:path*",
      has: [{ type: "host" as const, value: host }],

      // 308 rather than 301: Next's `permanent` flag, and the method-preserving
      // equivalent. Permanent is correct here — the intent is to consolidate
      // the domains for good — but confirm the behaviour on a preview before
      // enabling it in production, because permanent redirects are cached hard
      // by browsers and are painful to walk back.
      permanent: true,
      destination: `${destination}/:path*`,
    }));
  },
};

export default nextConfig;
