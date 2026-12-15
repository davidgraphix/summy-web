import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import { BRAND_NAME, BRAND_TAGLINE, LEGAL_NAME, SITE_URL } from "@/lib/brand";

const sans = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans", weight: ["400", "500", "600", "700", "800"] });

export const metadata: Metadata = {
  // Now that the domain is confirmed, metadataBase is always set. Everything
  // below can therefore give canonical and Open Graph URLs as paths, and Next
  // resolves them against this origin — which is what makes a canonical tag
  // absolute, as the spec requires.
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${BRAND_NAME} - ${BRAND_TAGLINE}`,
    template: `%s · ${BRAND_NAME}`,
  },
  description:
    "Genuine TVs, refrigerators, air conditioners and appliances with nationwide delivery. "
    + `${LEGAL_NAME}.`,

  // Inherited by every route that does not set its own. Routes that must stay
  // out of the index override it rather than relying on robots.txt, which
  // stops a crawl but cannot remove a URL from results.
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  },

  // No canonical here, deliberately. Metadata inherits down the tree, so a
  // canonical on the root is inherited by every route that does not set its
  // own — which had /cart and /login each declaring the home page as their
  // canonical URL. That is a cross-URL canonical saying "this page is a
  // duplicate of the home page", contradicting the noindex those routes also
  // send. Canonicals are set per route instead: the storefront layout owns the
  // home page's, and each route that needs a different one overrides it.
  openGraph: {
    title: BRAND_NAME,
    description: `Genuine electronics and appliances with nationwide delivery. ${LEGAL_NAME}.`,
    siteName: BRAND_NAME,
    type: "website",
    locale: "en_NG",
  },
  twitter: {
    card: "summary_large_image",
    title: BRAND_NAME,
    description: `Genuine electronics and appliances with nationwide delivery. ${LEGAL_NAME}.`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={sans.variable} suppressHydrationWarning>
      <body className="font-sans">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
