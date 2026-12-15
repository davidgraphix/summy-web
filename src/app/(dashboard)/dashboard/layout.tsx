import type { Metadata } from "next";

/**
 * Carries the <code>noindex</code> directive for the customer account area.
 *
 * <p>
 * It exists only to hold metadata. The surrounding
 * <code>(dashboard)/layout.tsx</code> is a client component, and a client
 * component cannot export <code>metadata</code> — so without a server layout
 * somewhere on this path there is no way to emit a robots directive for
 * <code>/dashboard</code> at all. Disallowing the path in
 * <code>robots.txt</code> is not a substitute: it prevents the crawl, not the
 * listing, and a blocked page can never be seen to say "do not index me".
 * </p>
 *
 * <p>
 * Rendering nothing but <code>children</code> keeps it inert — no markup, no
 * behaviour, no change to how the dashboard looks or works.
 * </p>
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function DashboardMetadataLayout({ children }: { children: React.ReactNode }) {
  return children;
}
