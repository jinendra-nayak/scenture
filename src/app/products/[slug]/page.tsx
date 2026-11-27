import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { collectionBySlug } from "@/data/collections";
import { productBySlug, products, relatedProducts } from "@/data/products";
import { minPrice } from "@/data/products";
import { site } from "@/lib/site";
import { AddToCart } from "@/components/products/add-to-cart";
import { Carousel } from "@/components/ui/carousel";
import { ProductCard } from "@/components/products/product-card";
import { ProductGallery } from "@/components/products/product-gallery";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return { title: "Candle not found" };
  const img = p.images[0];
  return {
    title: p.name,
    description: `${p.name}, from ₹${minPrice(p)}. ${p.description}`.slice(0, 200),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { type: "website", title: `${p.name} | Scenture`, description: p.description, images: img ? [{ url: img.src, width: img.width, height: img.height, alt: img.alt }] : undefined },
  };
}

/** Instant shell while the product resolves (also the route's loading state). */
function ProductSkeleton() {
  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-24 pt-6 sm:px-8 sm:pt-10" aria-busy="true" aria-label="Loading candle">
      <div className="mb-6 h-4 w-56 animate-pulse bg-cream" />
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="aspect-[4/5] animate-pulse bg-cream lg:col-span-7" />
        <div className="space-y-5 lg:col-span-5">
          <div className="h-4 w-32 animate-pulse bg-cream" />
          <div className="h-14 w-3/4 animate-pulse bg-cream" />
          <div className="h-24 animate-pulse bg-cream" />
          <div className="h-40 animate-pulse bg-cream" />
        </div>
      </div>
    </div>
  );
}

export default function ProductPage({ params }: Props) {
  return (
    <Suspense fallback={<ProductSkeleton />}>
      <ProductDetail params={params} />
    </Suspense>
  );
}

async function ProductDetail({ params }: Props) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();

  const collection = collectionBySlug(p.collection);
  const related = relatedProducts(p, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images.map((i) => `${site.url}${i.src}`),
    brand: { "@type": "Brand", name: site.name },
    offers: p.variants.map((v) => ({
      "@type": "Offer", name: v.label, priceCurrency: "INR", price: v.price,
      availability: "https://schema.org/InStock", url: `${site.url}/products/${p.slug}`,
    })),
  };

  return (
    <div className="mx-auto max-w-[88rem] px-5 pb-32 pt-6 sm:px-8 sm:pt-10 lg:pb-24">
      <nav aria-label="Breadcrumb" className="mb-2 flex items-center gap-1.5 whitespace-nowrap text-[0.6875rem] uppercase tracking-[0.06em] text-mute sm:text-xs sm:tracking-[0.16em]">
        <Link href="/shop" className="inline-flex min-h-11 min-w-11 items-center hover:text-ink">Shop</Link><ChevronRight className="size-3.5 shrink-0" />
        {collection && <><Link href={`/shop?collection=${collection.slug}`} className="inline-flex min-h-11 min-w-11 items-center hover:text-ink">{collection.name}</Link><ChevronRight className="size-3.5 shrink-0" /></>}
        <span aria-current="page" className="min-w-0 truncate text-ink">{p.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7"><ProductGallery images={p.images} name={p.name} /></div>

        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow">{collection?.name}</p>
          <h1 className="h-section mt-3 text-ink">{p.name}</h1>
          <p className="mt-2 font-display text-2xl italic text-bark">{p.tagline}</p>
          <p className="mt-6 text-base leading-relaxed text-mute">{p.description}</p>
          <div className="mt-8"><AddToCart product={p} sticky /></div>

          <div className="mt-10">
            <h2 className="h-card text-2xl text-ink">Product information</h2>
            <dl className="mt-4 divide-y divide-ink/10 border-t border-ink/10 text-sm">
              <div className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-mute">Collection</dt><dd className="text-ink">{collection?.name}</dd></div>
              {(p.fragrance || p.fragranceOptions) && (
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-mute">Fragrance</dt><dd className="text-ink">{p.fragrance ?? p.fragranceOptions?.join(", ")}</dd></div>
              )}
              {p.customizable && (
                <div className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-mute">Customizable</dt><dd className="text-ink">{p.customizable.join(" and ")}. Add details in the instructions box.</dd></div>
              )}
              <div className="grid grid-cols-[8rem_1fr] gap-4 py-3"><dt className="text-mute">Ordering</dt><dd className="text-ink">Check out here, confirm on WhatsApp</dd></div>
            </dl>
            <p className="mt-4 text-sm text-mute"><Link href="/policies" className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-accent">Return, exchange &amp; refund policy</Link></p>
          </div>
        </div>
      </div>

      {p.videos && p.videos.length > 0 && (
        <section aria-labelledby="clips-title" className="mt-16 sm:mt-24">
          <h2 id="clips-title" className="h-section text-ink">In the light</h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {p.videos.map((v, i) => (
              <li key={v.src}>
                <video className="aspect-video w-full bg-sand object-cover" src={v.src} poster={v.poster} muted loop playsInline controls preload="none" aria-label={`${p.name} clip ${i + 1}`} />
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="related-title" className="mt-16 sm:mt-24">
        <h2 id="related-title" className="h-section text-ink">You may also love</h2>
        <div className="mt-10">
          <Carousel label="Related candles">
            {related.map((r) => <ProductCard key={r.slug} product={r} />)}
          </Carousel>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </div>
  );
}
