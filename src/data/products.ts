import images from "./images.generated.json";
import type { Product, ProductImage } from "./types";

type Raw = { src: string; width: number; height: number }[];
const imgs = images as Record<string, Raw>;

/** Attach alt text to the generated image list (src/width/height come from scripts/prepare-assets.py). */
function pics(slug: string, name: string, alts: string[]): ProductImage[] {
  return (imgs[slug] ?? []).map((im, i) => ({ ...im, alt: alts[i] ?? `${name}, view ${i + 1}` }));
}

/**
 * Catalogue. Names, descriptions, fragrances and prices are taken from SCENTURE.docx; photographs come from
 * "scenture data/". Nothing else is added. See DATA-GAPS.md for what the documents do not say.
 */
export const products: Product[] = [
  {
    slug: "bubble-candle",
    name: "Bubble Candle",
    collection: "signature",
    tagline: "Minimal design, cozy elegance.",
    description:
      "The Bubble Candle is a perfect blend of minimal design and cozy elegance, created to add a soft aesthetic touch to your space. Available in fragrances like Vanilla, Lily, Coffee, Lavender, Ocean Breeze, Rose Garden and Jasmine, it can also be customized in colours to match your style and mood. Simple, stylish, and timeless, perfect for adding warmth and personality to any corner.",
    images: pics("bubble-candle", "Bubble Candle", [
      "Bubble Candle on a wooden slice beside a green plant",
      "Bubble Candle, three-quarter view",
      "Bubble Candle, side view",
      "Bubble Candle, wide shot",
      "Bubble Candle, close composition",
    ]),
    variants: [{ id: "three-layer", label: "3 Layer Bubble Candle", price: 199 }, { id: "two-layer", label: "2 Layer Bubble Candle", price: 99 }],
    fragranceOptions: ["Vanilla", "Lily", "Coffee", "Lavender", "Ocean Breeze", "Rose Garden", "Jasmine"],
    customizable: ["colour"],
    featured: true,
  },
  {
    slug: "coconut-candle",
    name: "Coconut Shell Candle",
    collection: "signature",
    tagline: "Ocean breeze in a natural coconut shell.",
    description:
      "A beautifully hand-poured candle in a natural coconut shell, infused with the refreshing scent of ocean breeze that instantly brings a sense of freshness and calm to your space. The light, airy fragrance creates a soothing atmosphere, like a gentle sea wind flowing through your room. Its warm glow combined with tropical simplicity makes it perfect for unwinding, slowing down, and adding a touch of natural luxury to your everyday moments. Perfect for creating a calm, coastal escape at home.",
    images: pics("coconut-candle", "Coconut Shell Candle", [
      "Coconut Candle lit, the orange-slice design glowing",
      "Pair of Coconut Candles in shell halves",
      "Close view of the orange-slice design",
      "Coconut Candles from the side",
      "Coconut Candles, angled view",
      "Coconut Candles, overhead",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 349 }],
    fragrance: "Ocean Breeze",
    featured: true,
    videos: [1, 2, 3].map((n) => ({ src: `/products/coconut-candle/clip-${n}.mp4`, poster: `/products/coconut-candle/clip-${n}.jpg` })),
  },
  {
    slug: "drift-cloud",
    name: "Drift Cloud Candle",
    collection: "signature",
    tagline: "Slow, dreamy calm, like rain meeting the shore.",
    description:
      "The name Drift Cloud perfectly captures that feeling of slow, dreamy calm, like your thoughts gently floating away while rain falls outside or waves quietly touch the shore. Infused with the fresh scent of ocean breeze, this candle creates a cool, airy atmosphere that feels like monsoon winds meeting coastal air. It brings that peaceful in-between moment where everything softens: stress fades, time slows, and your space feels light, fresh, and deeply calming, like drifting between rainy skies and beachside escapes.",
    images: pics("drift-cloud", "Drift Cloud Candle", [
      "Drift Cloud candle in a glass jar with its label",
      "Drift Cloud, tall view",
      "Drift Cloud from above, cloud shape on blue wax",
      "Drift Cloud from above, close",
      "Drift Cloud jar on a white cloth",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 499 }],
    fragrance: "Ocean Breeze",
    featured: true,
  },
  {
    slug: "eternal-rose",
    name: "Eternal Rose Candle",
    collection: "signature",
    tagline: "A bloom that never fades.",
    description:
      "Roses symbolize love, beauty, and timelessness: fleeting in nature, yet unforgettable in memory. But what if their essence could last forever? That is the inspiration behind Eternal Rose Candle, a fragrance that never withers and a feeling that lingers far beyond the moment. The moment you light it, the atmosphere begins to change. Your home transforms into a blooming rose garden, where every breath carries the soft sweetness of fresh petals. With every flicker, Eternal Rose Candle gently reminds you: some moments, some feelings, and some scents are meant to last forever.",
    images: pics("eternal-rose", "Eternal Rose Candle", [
      "Three Eternal Rose jars on a red backdrop",
      "Eternal Rose jars, close composition",
      "Eternal Rose from above, the rose in full view",
      "Eternal Rose jars seen from above",
      "Single Eternal Rose jar",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 499 }],
    fragrance: "Rose Garden",
    featured: true,
  },
  {
    slug: "golden-glow",
    name: "Golden Glow Candle",
    collection: "noor",
    tagline: "Transparent gel wax with delicate golden flakes.",
    description:
      "Crafted with transparent gel wax and delicate golden flakes, the Golden Glow Candle shines with a soft, luxurious sparkle that instantly elevates any space. The warm golden shimmer creates a festive and elegant atmosphere, making every moment feel special. Perfect for festivals, weddings, and thoughtful gifting, it is a beautiful blend of simplicity, glow, and celebration.",
    images: pics("golden-glow", "Golden Glow Candle", [
      "Golden Glow candle on dark satin",
      "Golden Glow, close view",
      "Golden Glow, front view",
      "Two Golden Glow candles on dark satin",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 229 }],
    fragrance: "Jasmine",
  },
  {
    slug: "lavender-dream",
    name: "Lavender Dream Candle",
    collection: "signature",
    tagline: "A soft lavender haze at midnight.",
    description:
      "It's that soft lavender haze at midnight where everything finally goes quiet and your mind just… chills. This candle throws a dreamy floral vibe in your room, like soft purple skies, slow thoughts, and that “I'm safe, I'm okay” feeling. It's cozy, a little romantic, a little lost in your head, but in the best way. Just light it, and suddenly the stress doesn't feel so loud anymore.",
    images: pics("lavender-dream", "Lavender Dream Candle", [
      "Lavender Dream candle with its daisy design and purple label",
      "Lavender Dream, label view",
      "Lavender Dream from above, the daisy in full",
      "Lavender Dream, angled view",
      "Lavender Dream on a crocheted mat",
      "Lavender Dream in a clear jar",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 499 }],
    fragrance: "Lavender",
    featured: true,
  },
  {
    slug: "modak-candle",
    name: "Modak Candle",
    collection: "noor",
    tagline: "A soft festive glow for Ganpati.",
    description:
      "Perfect for Ganpati's welcome and the 9 days of celebration, bringing a soft festive glow into your home with the Modak Candle. A beautiful blend of tradition and light that adds warmth, joy, and devotion to every moment. Celebrate Ganesh Chaturthi with simplicity, sweetness, and positivity in every flame.",
    images: pics("modak-candle", "Modak Candle", [
      "Modak candles in pink, yellow and white on a silver tray",
      "Modak candles on an ornate tray",
      "Modak candles, angled view",
      "Modak candles, close composition",
      "Modak candles, wide view",
      "Modak candles on a bright backdrop",
    ]),
    variants: [{ id: "pack-6", label: "Pack of 6", price: 80 }, { id: "pack-12", label: "Pack of 12", price: 160 }],
    fragrance: "Vanilla",
    customizable: ["fragrance"],
    featured: true,
  },
  {
    slug: "pillar-candle",
    name: "Pillar Candle",
    collection: "signature",
    tagline: "A timeless piece, fully customizable.",
    description:
      "The Pillar Candle is a timeless piece designed to add elegance and warmth to any space. With its clean, classic form, it blends effortlessly into both modern and traditional décor settings. Fully customizable in colour and fragrance, it allows you to create a candle that matches your mood, occasion, or aesthetic. Whether used for décor or gifting, it brings a soft, comforting glow that enhances every moment with simplicity and charm.",
    images: pics("pillar-candle", "Pillar Candle", [
      "Pillar Candle, tall ribbed form",
      "Pillar Candle on dark satin",
      "Pillar Candle against a dark backdrop",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 999 }],
    customizable: ["fragrance", "colour"],
  },
  {
    slug: "tealight-candle",
    name: "Tealight & Diya Candle",
    collection: "noor",
    tagline: "Tradition and elegance, in a warm festive glow.",
    description:
      "Tealight & Diya Candles are a simple blend of tradition and elegance, designed to bring a warm festive glow to your space. Infused with a soft jasmine fragrance, they create a calm and pleasant atmosphere. Perfect for Diwali celebrations, pooja rituals, and customized festive hampers.",
    images: pics("tealight-candle", "Tealight & Diya Candle", [
      "Pink heart tealights arranged as a flower",
      "Pink heart tealights, close",
      "Brown heart tealights",
      "Round tealights in blue-grey and pink",
      "Heart and round tealights in several colours",
      "White tealights laid out in rows",
    ]),
    variants: [{ id: "tealight-6", label: "Tealight, pack of 6", price: 50 }, { id: "tealight-12", label: "Tealight, pack of 12", price: 100 }, { id: "diya-6", label: "Diya, pack of 6", price: 90 }, { id: "diya-12", label: "Diya, pack of 12", price: 180 }],
    fragrance: "Jasmine",
    customizable: ["fragrance"],
  },
  {
    slug: "treelyn-candle",
    name: "Treelyn – Winter Whispers Candle",
    collection: "christmas",
    tagline: "A wooden Christmas tree filled with soy wax.",
    description:
      "Treelyn – Winter Whispers Candle is designed in a beautiful wooden tree-shaped form, filled with soy wax that perfectly reflects the essence of a Christmas tree. It brings a natural Christmas vibe to your space, capturing the warmth and magic of holiday season décor in the most aesthetic way. Infused with a soft vanilla fragrance, it fills your home with a sweet, comforting aroma that feels warm, cozy, and inviting. A modern elegance made to brighten every Christmas moment.",
    images: pics("treelyn-candle", "Treelyn – Winter Whispers Candle", [
      "Treelyn Candle with gold ribbon and red berries",
      "Treelyn Candle, angled view",
      "Treelyn Candle, close",
      "Treelyn Candle beside the Winter Reindeer",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 299 }],
    fragrance: "Vanilla",
    latest: true,
  },
  {
    slug: "winter-reindeer-light-candle",
    name: "Winter Reindeer Light Candle",
    collection: "christmas",
    tagline: "Holiday memories wrapped in light.",
    description:
      "The Winter Reindeer Light Candle is beautifully crafted in a wooden reindeer shape, filled with smooth white soy wax that perfectly reflects the charm of winter. Its minimal design brings a soft Christmas warmth into your space, making it feel cozy and magical. Infused with a gentle vanilla fragrance, it creates a sweet, comforting aroma that feels like holiday memories wrapped in light. A perfect festive piece to decorate, gift, and celebrate the joy of Christmas.",
    images: pics("winter-reindeer-light-candle", "Winter Reindeer Light Candle", [
      "Winter Reindeer Light Candle with a Merry Christmas bead banner",
      "Winter Reindeer Light Candle, front view",
      "Winter Reindeer Light Candle, close",
      "Winter Reindeer Light Candle, upright",
      "Winter Reindeer Light Candle with festive beads",
      "Winter Reindeer and Treelyn candles together",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 299 }],
    fragrance: "Vanilla",
    latest: true,
  },
  {
    slug: "yin-yang-candle",
    name: "Yin & Yang Candle",
    collection: "signature",
    tagline: "Harmony and balance in black and white.",
    description:
      "The Yin & Yang Candle in black and white beautifully represents harmony and balance, where two opposites exist in perfect unity. With its minimal and aesthetic design, it adds a calm, modern touch to any space while reflecting peaceful energy. The fragrance can be customized, making it a personal piece that fits your mood and moment. It's a simple yet meaningful candle for spaces that value stillness, clarity, and quiet luxury.",
    images: pics("yin-yang-candle", "Yin & Yang Candle", [
      "Yin & Yang Candle on a wooden stand",
      "Yin & Yang Candle, close",
      "Yin & Yang Candle from above",
      "Yin & Yang Candle, top view",
      "Yin & Yang Candle, wide",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 349 }],
    customizable: ["fragrance"],
    latest: true,
  },
  {
    slug: "you-make-my-heart-melt",
    name: "You Make My Heart Melt",
    collection: "signature",
    tagline: "Smells like love, feels like magic.",
    description:
      "Meet Make My Heart Melt, a beautifully crafted candle designed to turn ordinary moments into something deeply romantic and unforgettable. Made with delicate heart-shaped soy wax melts and a rose fragrance, it fills your space with the gentle essence of love in the air. As the tiny hearts slowly melt, they release a captivating aroma of roses and soft floral notes that wrap around your space like a warm embrace. With every flicker of the flame, the fragrance grows deeper, stirring sweet memories, soft emotions, and a sense of calm romance. Light it. Feel it. Let your heart melt.",
    images: pics("you-make-my-heart-melt", "You Make My Heart Melt", [
      "You Make My Heart Melt jar with its printed label",
      "From above, red wax hearts on cream wax",
      "From above, the heart design in close view",
      "Three You Make My Heart Melt jars",
      "Three jars, close composition",
      "Jar with a wooden lid",
    ]),
    variants: [{ id: "standard", label: "Standard", price: 499 }],
    fragrance: "Rose Garden",
    featured: true,
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const featuredProducts = () => products.filter((p) => p.featured);
export const latestProducts = () => products.filter((p) => p.latest);
export const productsInCollection = (slug: string) => products.filter((p) => p.collection === slug);
export const relatedProducts = (p: Product, n = 4) => {
  const same = products.filter((x) => x.slug !== p.slug && x.collection === p.collection);
  const rest = products.filter((x) => x.slug !== p.slug && x.collection !== p.collection);
  return [...same, ...rest].slice(0, n);
};

export const minPrice = (p: Product) => Math.min(...p.variants.map((v) => v.price));
export const hasChoice = (p: Product) => p.variants.length > 1;

/** Every fragrance named in the catalogue, for the shop filter. */
export const allFragrances = [...new Set(products.flatMap((p) => [...(p.fragranceOptions ?? []), ...(p.fragrance ? [p.fragrance] : [])]))].sort();
