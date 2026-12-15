import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";

/**
 * Crawl directives for the storefront.
 *
 * <p>
 * Two things this file deliberately does not do.
 * </p>
 *
 * <p>
 * It does not try to keep pages out of the index. Disallow stops a crawl, not
 * an indexing — a blocked URL that is linked from anywhere can still appear in
 * results, listed without a description, and blocking it guarantees the
 * crawler never sees the <code>noindex</code> that would have removed it
 * properly. Keeping a page out of the index is the job of a robots meta
 * directive on the page itself, which is why every private route in this app
 * carries <code>robots: &#123; index: false &#125;</code> in its own metadata.
 * The entries below exist to stop crawl budget being spent on routes that
 * cannot render anything useful to a signed-out visitor.
 * </p>
 *
 * <p>
 * It also does not block query strings wholesale. <code>/?search=</code> is the
 * storefront's own search and is not worth crawling, but a blanket rule on
 * parameters is how sites accidentally hide their own faceted category pages.
 * Only the specific parameter is named.
 * </p>
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",

        // CSS, JavaScript, fonts and images stay crawlable. Blocking them
        // stops Google rendering the page as a visitor sees it, and this
        // storefront renders its product feed entirely on the client — a
        // blocked bundle would leave the crawler looking at an empty page.
        allow: "/",

        disallow: [
          // Signed-in areas. Nothing here renders for a crawler, and every one
          // of these routes also sets noindex in its own metadata.
          "/admin",
          "/dashboard",

          // Purchase funnel. Session-specific and valueless as a search result.
          "/cart",
          "/checkout",
          "/payment/",

          // Authentication. Verification and reset links carry single-use
          // tokens in the query string and must never be fetched by a crawler.
          "/login",
          "/register",
          "/forgot-password",
          "/reset-password",
          "/verify-email",

          // Internal search results: near-infinite, thin, and duplicative of
          // the pages they list.
          "/?search=",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
