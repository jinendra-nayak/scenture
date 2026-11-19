import type { MetadataRoute } from "next";
import { products } from "@/data/products";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ["", "/shop", "/collections", "/about", "/contact", "/policies"].map((p) => ({ url: `${site.url}${p}` }));
  return [...pages, ...products.map((p) => ({ url: `${site.url}/products/${p.slug}` }))];
}
