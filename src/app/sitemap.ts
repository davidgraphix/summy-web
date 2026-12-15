import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/brand";
import { productsApi } from "@/features/products/products-api";
import type { ProductSummary } from "@/types/models";

/**
 * The crawlable index of the storefront.
 *
 * <p>
 * This is the site's only reliable discovery path. The storefront is a single
 * client-rendered feed with infinite scroll, so the homepage HTML contains no
 * product anchors at all — a crawler arriving at the root has nothing to
 * follow, and every product page is in practice an orphan. Until the listing
 * pages gain real links, whatever is listed here is what search engines can
 * find.
 * </p>
 *
 * <p>
 * Only URLs that actually resolve are listed. Category pages are deliberately
 * absent: there are no category routes yet, and pointing a sitemap at URLs that
 * 404 is worse than omitting them.
 * </p>
 */

/** Brevity over cleverness: the backend caps page size at 100. */
const API_PAGE_SIZE = 100;

/**
 * Stop fetching after this many pages.
 *
 * <p>
 * A guard against an unbounded loop if the API ever reports a page count it
 * does not honour. At 100 per page this allows 5,000 products, far above the
 * current catalogue, and well inside the 50,000-URL sitemap limit — past that
 * this file needs to become a sitemap index.
 * </p>
 */
const MAX_PAGES = 50;

/** Long enough for a suspended free-tier instance to finish starting. */
const COLD_START_RETRY_DELAY_MS = 8000;

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await fetchIndexableProducts();

  return [
    {
      url: `${SITE_URL}/`,
      changeFrequency: "daily",
      priority: 1,
    },
    ...products.map((product) => ({
      url: `${SITE_URL}/products/${encodeURIComponent(product.slug)}`,

      // A real timestamp from the record, never the time of the request.
      // Stamping every entry with "now" on every crawl is a well-known way to
      // teach crawlers that lastmod from this site means nothing.
      //
      // The storefront list endpoint exposes createdAtUtc but not
      // lastModifiedAtUtc, which only the detail endpoint carries. Fetching 218
      // products individually to improve one field is not a trade worth making,
      // so creation date stands in: honest, stable, and never fabricated.
      // Surfacing lastModifiedAtUtc on the summary DTO is a small backend
      // change queued for the next phase.
      lastModified: new Date(product.createdAtUtc),
      changeFrequency: "weekly" as const,
      priority: 0.8,
    })),
  ];
}

/**
 * Every product that is safe to advertise to a crawler.
 *
 * <p>
 * The endpoint is already published-only, but the status flags are checked
 * again here rather than trusted. A sitemap is a set of promises about what
 * will return 200, and the cost of re-reading two booleans is nothing next to
 * the cost of listing a URL that does not resolve.
 * </p>
 */
async function fetchIndexableProducts(): Promise<ProductSummary[]> {
  const collected: ProductSummary[] = [];

  try {
    for (let pageNumber = 1; pageNumber <= MAX_PAGES; pageNumber++) {
      const page = await listWithColdStartRetry(pageNumber);

      collected.push(...page.items.filter(isIndexable));

      if (!page.hasNextPage) break;
    }
  } catch (error) {
    // A sitemap that 500s is worse than a short one: search engines back off
    // from a URL that keeps failing, and the homepage entry alone still gives
    // them somewhere to start. Whatever was collected before the failure is
    // still valid, so it is returned rather than discarded.
    console.error("[sitemap] product fetch failed; serving a partial sitemap", error);
  }

  return dedupeBySlug(collected);
}

/**
 * Fetches a page, giving a sleeping API one chance to wake up.
 *
 * <p>
 * This route is prerendered at build time and then revalidated hourly, so the
 * first version of the sitemap a deployment serves is produced during the
 * build. The API is hosted on a free tier that suspends after inactivity and
 * can take the better part of a minute to answer the first request — precisely
 * the situation a deploy runs into, because nothing has been calling the API
 * while the build was queued.
 * </p>
 *
 * <p>
 * Without a retry, that cold start produces a sitemap containing only the home
 * page, and it stays that way until the next revalidation. One retry costs a
 * few seconds of build time and removes the most likely cause of an empty
 * sitemap going live.
 * </p>
 */
async function listWithColdStartRetry(pageNumber: number) {
  const query = { pageNumber, pageSize: API_PAGE_SIZE };

  try {
    return await productsApi.list(query);
  } catch (error) {
    console.warn(`[sitemap] page ${pageNumber} failed; retrying once for a cold API`, error);
    await new Promise((resolve) => setTimeout(resolve, COLD_START_RETRY_DELAY_MS));

    return productsApi.list(query);
  }
}

function isIndexable(product: ProductSummary): boolean {
  return product.isPublished && product.status === "Published" && Boolean(product.slug);
}

/**
 * Guards against the same URL appearing twice.
 *
 * <p>
 * Paging a list that is sorted by a non-unique key can repeat a row across page
 * boundaries when rows are inserted mid-crawl. Duplicate sitemap entries are a
 * validation warning, and the fix is cheap.
 * </p>
 */
function dedupeBySlug(products: ProductSummary[]): ProductSummary[] {
  return [...new Map(products.map((product) => [product.slug, product])).values()];
}
