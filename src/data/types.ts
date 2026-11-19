export type ProductImage = { src: string; width: number; height: number; alt: string };

/** Every product has at least one variant. A single-price product has one "Standard" variant. */
export type Variant = { id: string; label: string; price: number };

export type CollectionSlug = "noor" | "christmas" | "signature";

export type Product = {
  slug: string;
  name: string;
  collection: CollectionSlug;
  tagline: string;
  /** Wording from SCENTURE.docx. */
  description: string;
  images: ProductImage[];
  variants: Variant[];
  /** Fragrance fixed by the document, e.g. "Ocean Breeze". */
  fragrance?: string;
  /** Fragrances the shopper can pick from, only where the document lists them. */
  fragranceOptions?: string[];
  /** What the document says can be customised (shopper is asked to say how in the order note). */
  customizable?: ("fragrance" | "colour")[];
  /** Newest launches, shown in the home auto-swipe. */
  latest?: boolean;
  featured?: boolean;
  videos?: { src: string; poster: string }[];
};

export type Collection = {
  slug: CollectionSlug;
  name: string;
  blurb: string;
  /** product slug whose first photo is the cover */
  cover: string;
};
