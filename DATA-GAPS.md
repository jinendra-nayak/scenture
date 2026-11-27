# Data used, and what is still missing

Everything below comes from `scenture doc/SCENTURE.docx` and `Scenture.docx`. Nothing was invented.

## Used from the documents
- Product names, descriptions, fragrances and **prices** (kept per product/variant, as the document lists them).
- Collections named in the document: **Noor** and **Christmas**. Everything else sits in **Signature Candles** (my grouping).
- About Us, Founder's Message (Riya Nayak) and the Return, Exchange & Refund policy (`/about`, `/policies`).
- Customization / gifting / hamper text (`/contact`).
- "Special instruction" box on every product, fragrance filter in the shop, collection filter (the "points to add" list).
- Layout notes from `Scenture.docx`: centred small logo, auto-swiping new launches with description + add to cart.

## Prices in use (₹)
| Product | Price |
|---|---|
| Bubble Candle | 3 layer 199, 2 layer 99 |
| Coconut Shell Candle | 349 |
| Drift Cloud, Eternal Rose, Lavender Dream, You Make My Heart Melt | 499 |
| Yin & Yang | 349 |
| Pillar | 999 |
| Treelyn, Winter Reindeer | 299 |
| Golden Glow | 229 |
| Modak | pack of 6: 80, pack of 12: 160 |
| Tealight & Diya | tealight 6: 50, 12: 100; diya 6: 90, 12: 180 |

The brief said "₹699 fixed", but the document lists the prices above; **the document's prices were chosen** when asked. To switch to a flat ₹699, set every `price` in `src/data/products.ts`.

## Documented but NOT on the site (no photos supplied)
- **Lotus Urli Candle** (small 179, medium 229, large 279)
- **Penuat (peanut) Shape Candle** (899)

Add photos to `scenture data/<folder>/`, register them in `scripts/prepare-assets.py`, run it, then add the product to `src/data/products.ts`.

## Still needed from you
- **Email address**: the documents have a blank (`_____`). None is shown anywhere. The policy page says "contact us on WhatsApp" instead.
- **Fragrance lists for customizable products** (Pillar, Yin & Yang, Modak, Tealight & Diya): the document says "customizable (filter option)" without listing choices, so those products use the instructions box. Only Bubble Candle lists its fragrances.
- **Shipping charges, delivery areas, delivery time**: not documented, so checkout says shipping is confirmed on WhatsApp. Set `shippingFee` in `src/lib/site.ts` once decided.
- **Reviews**: none exist, so there is no reviews section.
- **Best sellers**: no sales data, so the home section is "Explore the collection". Featured flags are hand-picked in `products.ts`.
- **"New arrivals"** uses Treelyn, Winter Reindeer and Yin & Yang (the newest photo dates). Change `latest: true` flags in `products.ts`.
- **Product photos**: several are dark or on strong red/black backdrops; a consistent neutral backdrop would lift the site.
- **Domain**: set `NEXT_PUBLIC_SITE_URL` for correct canonical / Open Graph URLs.
