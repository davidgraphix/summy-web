import { BRAND_NAME } from "@/lib/brand";
import type { Metadata } from "next";
import { productsApi } from "@/features/products/products-api";
import { ProductDetail } from "./product-detail";

interface Props { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const p = await productsApi.bySlug(slug);
    // SEO fields set in the admin dashboard take precedence over the defaults.
    const title = p.seo.metaTitle?.trim() || p.name;
    const description =
      p.seo.metaDescription?.trim() || p.shortDescription?.slice(0, 160) || `Buy ${p.name} on ${BRAND_NAME}`;
    const image = p.images.find((i) => i.isFeatured)?.secureUrl ?? p.images[0]?.secureUrl;

    // Built from the slug that was requested, not from anything the API
    // returns, so the canonical always matches the URL actually being served.
    const path = `/products/${encodeURIComponent(slug)}`;

    return {
      title,
      description,

      // Resolved against metadataBase into an absolute URL. Without this the
      // same product is indexable on every host that serves the app.
      alternates: { canonical: path },

      openGraph: {
        title,
        description,
        images: image ? [image] : [],
        url: path,
        type: "website",
      },
    };
  } catch {
    // A product that cannot be loaded must not be advertised to a crawler. The
    // page itself still renders its own not-found state; this only stops a
    // failed lookup being indexed as a real, empty product page.
    //
    // The canonical is restated rather than left to inherit: without it this
    // page picks up the storefront layout's "/" and claims to be a duplicate of
    // the home page. A lookup can fail because the API is briefly unreachable,
    // so this path is reached for products that genuinely exist.
    return {
      title: "Product",
      robots: { index: false, follow: true },
      alternates: { canonical: `/products/${encodeURIComponent(slug)}` },
    };
  }
}

export default async function ProductPage({ params }: Props) {
  const { slug } = await params;
  return <ProductDetail slug={slug} />;
}
