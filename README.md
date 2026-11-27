# Scenture

Handcrafted-candle storefront. Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide.

Customers pick candles, enter delivery details, review the order and **send it on WhatsApp**. There is no online payment, server or order database: the WhatsApp message is the order record.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Structure
```
src/app          / · shop · collections · products/[slug] · cart · checkout (review, confirmation) · about · contact · policies
src/components   layout/ home/ products/ cart/ checkout/ whatsapp/ ui/
src/data         products.ts · collections.ts · types.ts · images.generated.json (from the script)
src/lib          site.ts (phone / WhatsApp / Instagram) · whatsapp.ts (order message + link) · cart.ts (pure logic) · cart-store.ts (persisted) · checkout.ts (validation, totals) · checkout-store.ts
scripts          prepare-assets.py  (logo, optimised photos, compressed videos)
```

- **Catalogue:** `src/data/products.ts`, built from `scenture doc/SCENTURE.docx`. Each product has variants with prices; see **DATA-GAPS.md** for what the documents do not cover.
- **Checkout:** bag → details → review → send on WhatsApp → confirmation. Validation lives in `src/lib/checkout.ts` (Indian mobile, 6-digit PIN matched to the state's postal zone).
- **WhatsApp ordering:** `src/lib/whatsapp.ts` builds one message with the order reference, items, amounts and delivery details for `https://wa.me/919998426581`. The site cannot detect whether it was sent, so the shopper confirms; only then is the bag cleared.
- **Shipping:** set `shippingFee` in `src/lib/site.ts` (`null` = "confirmed on WhatsApp", `0` = free).
- **Customer data:** details and the last order stay in the shopper's `localStorage`.
- **Quantity:** any whole number from 1 to 999 (quick picks 1, 2, 3, 5, or type any number). Subtotal and grand total are computed from catalogue prices.
- **Cart:** persisted in `localStorage` (`scenture-cart-v2`); stores slug / variant / fragrance / quantity / note only; names and prices are always read from the catalogue.
- **Contact:** phone `+91 9998426581`, WhatsApp `919998426581`, Instagram profile: all in `src/lib/site.ts`. No email or postal address exists, so none is shown.
- **Design tokens:** colours, type scale, radius, shadow and the `shell` / `section-y` layout utilities are in `src/app/globals.css`. Palette comes from the logo: sage `#818e70`, deep sage `#586448` for buttons and links, cream `#fcf9ee`, olive ink `#272a21`. Cormorant Garamond headings, Jost body.
- **Assets:** raw photos in `scenture data/` and `logo/` and the docs in `scenture doc/` are git-ignored; run `python3 scripts/prepare-assets.py` (Pillow + ffmpeg) to rebuild `public/`.
