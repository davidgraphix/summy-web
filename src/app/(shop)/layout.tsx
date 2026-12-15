import type { Metadata } from "next";
import { Header } from "@/components/shared/header";
import { CartDrawer } from "@/components/shared/cart-drawer";
import { StoreFooter } from "@/components/shared/store-footer";

/**
 * The home page's canonical URL.
 *
 * <p>
 * It lives here rather than on the page because the storefront page is a client
 * component and cannot export metadata, and rather than on the root layout
 * because the root is inherited by the account, admin and auth routes too — all
 * of which would then have claimed to be duplicates of the home page.
 * </p>
 *
 * <p>
 * The product page and the three funnel routes beneath this layout each set
 * their own, so this value only ever reaches <code>/</code>. That matters for
 * the duplicate currently served on the secondary domain: a self-referencing
 * canonical here is what identifies this origin as the original.
 * </p>
 */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  openGraph: { url: "/" },
};

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      {children}
      <CartDrawer />
      <StoreFooter />
    </div>
  );
}
