import type { Collection } from "./types";

/** Display order everywhere (shop, home, collections, footer): Signature first (largest range), then Noor, then Christmas. */
export const collections: Collection[] = [
  {
    slug: "signature",
    name: "Signature Candles",
    blurb: "Bubbles, clouds, roses, coconut shells and more: candles made to calm a room and be seen.",
    cover: "bubble-candle",
  },
  {
    slug: "noor",
    name: "Noor Collection",
    blurb: "Festive candles for Ganpati, Diwali, pooja, weddings and gifting: modaks, golden gel, tealights and diyas.",
    cover: "modak-candle",
  },
  {
    slug: "christmas",
    name: "Christmas Collection",
    blurb: "Christmas-inspired candles in wooden tree and reindeer shapes, scented with soft vanilla.",
    cover: "treelyn-candle",
  },
];

export const collectionBySlug = (slug: string) => collections.find((c) => c.slug === slug);
