import type { Metadata } from "next";

/**
 * Holds the <code>noindex</code> directive for this route.
 *
 * <p>
 * The page itself is a client component and so cannot export
 * <code>metadata</code>; this server layout is the only place a robots
 * directive for the path can live. The <code>robots.txt</code> disallow is a
 * crawl-budget measure and does not keep a URL out of the index on its own.
 * </p>
 *
 * <p>
 * It renders <code>children</code> and nothing else, so the page is untouched.
 * </p>
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },

  // Self-referencing, overriding the storefront layout's "/". Inheriting that
  // would have this route declare the home page as its canonical, a
  // duplicate-of claim that contradicts the noindex directly above it.
  alternates: { canonical: "/checkout" },
  openGraph: { url: "/checkout" },
};

export default function NoIndexLayout({ children }: { children: React.ReactNode }) {
  return children;
}
