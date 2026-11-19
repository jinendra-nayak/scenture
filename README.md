# Scenture

Handcrafted-candle storefront. Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide.

Customers pick candles and quantities, then **order on WhatsApp**. There is no online payment and no fake checkout.

```bash
npm install
npm run dev                  # http://localhost:3000
npm run build && npm start
```

## Structure
```
src/app          / · shop · collections · products/[slug] · cart · about · contact · policies
src/components   layout/ home/ products/ cart/ whatsapp/ ui/
src/data         products.ts · collections.ts · types.ts · images.generated.json (from the script)
src/lib          site.ts (phone / WhatsApp / Instagram) · whatsapp.ts (order message + link) · cart.ts (pure logic) · cart-store.ts (persisted)
scripts          prepare-assets.py  (logo, optimised photos, compressed videos)
```

- **Catalogue:** `src/data/products.ts`, built from `scenture doc/SCENTURE.docx`. Each product has variants with prices; see **DATA-GAPS.md** for what the documents do not cover.
- **WhatsApp ordering:** `src/lib/whatsapp.ts` builds the message and `https://wa.me/919998426581?text=…` link. The same function powers product cards, product pages, the bag drawer, the bag page and the floating button.
- **Quantity:** any whole number from 1 to 999 (quick picks 1, 2, 3, 5, or type any number). Subtotal and grand total are computed from catalogue prices.
- **Cart:** persisted in `localStorage` (`scenture-cart-v2`); stores slug / variant / fragrance / quantity / note only; names and prices are always read from the catalogue.
- **Contact:** phone `+91 9998426581`, WhatsApp `919998426581`, Instagram profile: all in `src/lib/site.ts`. No email or postal address exists, so none is shown.
- **Design:** sage green from the logo + ivory, sand, bark, charcoal, clay, gold. Cormorant Garamond headings, Jost body.
- **Assets:** raw photos in `scenture data/` and `logo/` and the docs in `scenture doc/` are git-ignored; run `python3 scripts/prepare-assets.py` (Pillow + ffmpeg) to rebuild `public/`.
