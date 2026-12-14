import { Header } from "@/components/shared/header";
import { ChristmasBanner } from "@/components/shared/christmas-banner";
import { CartDrawer } from "@/components/shared/cart-drawer";
import { StoreFooter } from "@/components/shared/store-footer";

export default function ShopLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen">
      <Header />
      <ChristmasBanner />
      {children}
      <CartDrawer />
      <StoreFooter />
    </div>
  );
}