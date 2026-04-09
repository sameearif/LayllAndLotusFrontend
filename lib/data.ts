/**
 * Lyall & Lotus — Summer Collection 2025
 * Product & Collection data.
 * TODO: Replace with API calls when backend is integrated.
 */

export interface Collection {
  id: string;
  slug: string;
  name: string;
  description: string;
  image?: string;
  productCount: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  description: string;
  price: number;
  image: string;
  shade: string;          // colour name displayed to customer
  collectionSlug: string;
  category: string;
  sizes: string[];
}

// ─────────────────────────────────────────────────────────────
//  Collections
// ─────────────────────────────────────────────────────────────
const COLLECTIONS_DATA: Omit<Collection, "productCount">[] = [
  {
    id: "1",
    slug: "mens",
    name: "Men's Collection",
    description: "Refined summer essentials for the modern gentleman — fine linen shirts, tailored trousers, and unstructured blazers crafted for effortless warm-weather dressing.",
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "2",
    slug: "womens",
    name: "Women's Collection",
    description: "Sun-kissed silhouettes designed for effortless summer living — maxi dresses, silk blouses, and resort sets that move beautifully from the morning terrace to the evening promenade.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "3",
    slug: "linen",
    name: "The Linen Edit",
    description: "Our purest expression of summer luxury. Belgian and French-milled linen, garment-washed for softness, cut into timeless silhouettes that breathe beautifully in the heat.",
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "4",
    slug: "resort",
    name: "Resort Wear",
    description: "Holiday-ready pieces curated for the coastal life — kaftans, co-ords, and sundresses that transition effortlessly from the pool terrace to the waterfront dinner.",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "5",
    slug: "accessories",
    name: "Accessories",
    description: "The finishing touches that complete the summer wardrobe — hand-woven raffia hats, artisan leather bags, and resort sandals crafted to last a lifetime.",
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=400&auto=format&fit=crop",
  },
  {
    id: "6",
    slug: "signature",
    name: "Signature Edition",
    description: "Hand-selected artisan pieces produced in strictly limited quantities. Each piece is individually numbered and comes with a certificate of provenance.",
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=400&auto=format&fit=crop",
  },
];

// ─────────────────────────────────────────────────────────────
//  Products
// ─────────────────────────────────────────────────────────────
export const PRODUCTS: Product[] = [

  // ── Men's Collection ──────────────────────────────────────
  {
    id: "BZZ-M-01",
    slug: "the-riviera-linen-shirt",
    name: "The Riviera Linen Shirt",
    description: "Our signature linen shirt, cut from heritage French mill linen in a relaxed, slightly oversized silhouette. Garment-washed for immediate softness. Features a camp collar and mother-of-pearl buttons. The piece that started it all.",
    price: 195,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "mens",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-02",
    slug: "estate-linen-trouser",
    name: "Estate Linen Trouser",
    description: "Wide-leg tailored trousers in pure Belgian linen. A slightly higher rise and generous leg opening create an effortlessly elegant silhouette. Side-adjusters replace a belt for a cleaner line. The definitive summer trouser.",
    price: 240,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop",
    shade: "Sand",
    collectionSlug: "mens",
    category: "trousers",
    sizes: ["28", "30", "32", "34"],
  },
  {
    id: "BZZ-M-03",
    slug: "the-amalfi-knit-polo",
    name: "The Amalfi Knit Polo",
    description: "A knitted polo in a fine Italian cotton blend. The open-knit structure allows airflow while maintaining an impeccable drape. Ribbed collar and cuffs. Subtly textured — the kind of piece that photographs beautifully on a sun-lit terrace.",
    price: 165,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=800&auto=format&fit=crop",
    shade: "Sage",
    collectionSlug: "mens",
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-04",
    slug: "portofino-linen-short",
    name: "Portofino Linen Short",
    description: "Tailored shorts in garment-washed linen, cut to a mid-thigh length with a flat front and side pockets. A waistband tab allows for easy adjustment. Versatile enough for the boat and refined enough for the restaurant.",
    price: 135,
    image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop",
    shade: "Stone",
    collectionSlug: "mens",
    category: "shorts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-05",
    slug: "cote-dazur-unstructured-blazer",
    name: "Côte d'Azur Blazer",
    description: "An unstructured single-breasted blazer in a wool-silk-linen blend. Minimal internal structure preserves the shoulder shape while ensuring the jacket drapes naturally. Hand-sewn horn buttons. Ideal for the evening, over a linen shirt.",
    price: 495,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    shade: "Natural",
    collectionSlug: "mens",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-06",
    slug: "maritime-stripe-tee",
    name: "Maritime Stripe Tee",
    description: "A refined take on the Breton stripe in an Egyptian cotton single jersey. The fabric is notably heavier than a standard tee, giving it an excellent drape and longevity. Crew neck, slightly cropped. A summer wardrobe anchor.",
    price: 95,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory & Navy",
    collectionSlug: "mens",
    category: "tops",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-07",
    slug: "portofino-resort-shirt",
    name: "Portofino Resort Shirt",
    description: "A relaxed short-sleeve shirt printed with a subtle botanical print on washed cotton poplin. Box pleat at the back for ease of movement. Ideal worn open over a tee, or buttoned up at a waterfront dinner.",
    price: 210,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
    shade: "Sand Print",
    collectionSlug: "mens",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-M-08",
    slug: "capri-swim-short",
    name: "Capri Swim Short",
    description: "A boardshort cut in a quick-dry technical fabric with a woven waistband. Lined, with a back zip pocket. Long enough to double as a casual short on the promenade. The most elegant thing you can wear to the beach.",
    price: 110,
    image: "https://images.unsplash.com/photo-1582552938357-32b906df40cb?q=80&w=800&auto=format&fit=crop",
    shade: "Navy",
    collectionSlug: "mens",
    category: "shorts",
    sizes: ["S", "M", "L", "XL"],
  },

  // ── Women's Collection ─────────────────────────────────────
  {
    id: "BZZ-W-01",
    slug: "the-riviera-maxi-dress",
    name: "The Riviera Maxi Dress",
    description: "A flowing maxi in washed 100% linen with a V-neckline and adjustable tie at the waist. The fabric is intentionally light — it catches the breeze and moves with you. Available in ivory, which photographs beautifully against a coastal backdrop.",
    price: 345,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "womens",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-02",
    slug: "amalfi-linen-blouse",
    name: "Amalfi Linen Blouse",
    description: "A relaxed blouse in washed linen with a square neckline and slightly billowing sleeves. Tucks beautifully into high-waisted pieces or worn loose over a skirt. The softest linen we carry — it improves with every wash.",
    price: 185,
    image: "https://images.unsplash.com/photo-1434389677669-e08b4cac3105?q=80&w=800&auto=format&fit=crop",
    shade: "Sage",
    collectionSlug: "womens",
    category: "tops",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-03",
    slug: "the-cannes-midi-skirt",
    name: "The Cannes Midi Skirt",
    description: "A gathered midi skirt in a soft cotton-linen blend, printed with a faded floral in muted dusty rose tones. An elastic waistband ensures comfort across a full day. Pairs equally well with a linen blouse or a simple tee.",
    price: 220,
    image: "https://images.unsplash.com/photo-1583496661160-fb5218afa9a0?q=80&w=800&auto=format&fit=crop",
    shade: "Dusty Rose",
    collectionSlug: "womens",
    category: "skirts",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-04",
    slug: "cote-dazur-sundress",
    name: "Côte d'Azur Sundress",
    description: "A strappy sundress in a terracotta-tinted cotton voile. Gathered at the bust with adjustable spaghetti straps. The hem falls just below the knee in a subtle A-line. Effortless from the beach to the bistro.",
    price: 265,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    shade: "Terracotta",
    collectionSlug: "womens",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-05",
    slug: "the-positano-wide-trouser",
    name: "The Positano Wide Trouser",
    description: "Wide-leg tailored trousers in ivory linen. A high-rise waist elongates the silhouette, while the generous leg opening creates effortless movement. Side zip and hook closure. Our most versatile women's piece of the season.",
    price: 245,
    image: "https://images.unsplash.com/photo-1506629082955-511b1aa562c8?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "womens",
    category: "trousers",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-06",
    slug: "riviera-linen-jumpsuit",
    name: "Riviera Linen Jumpsuit",
    description: "A tailored wide-leg jumpsuit in washed Belgian linen. V-neckline, wide belt loops at the waist, and deep side pockets. One piece that requires nothing else — simply add sandals and step out.",
    price: 380,
    image: "https://images.unsplash.com/photo-1595776613215-fe04b78de7d0?q=80&w=800&auto=format&fit=crop",
    shade: "Sand",
    collectionSlug: "womens",
    category: "jumpsuits",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-07",
    slug: "the-capri-halter-top",
    name: "The Capri Halter Top",
    description: "A minimal halter in a fine blush cotton-linen weave. Ties at the neck and back for adjustable fit. Cropped to sit at the natural waist. A summer essential that pairs with everything from linen trousers to a printed skirt.",
    price: 145,
    image: "https://images.unsplash.com/photo-1532453288672-3a17f2e980ae?q=80&w=800&auto=format&fit=crop",
    shade: "Blush",
    collectionSlug: "womens",
    category: "tops",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-W-08",
    slug: "mediterranean-wrap-dress",
    name: "Mediterranean Wrap Dress",
    description: "A classic wrap silhouette in a fluid, printed viscose georgette. The adjustable wrap tie allows for a personalised fit, while the midi length adds an elegant ease. Hand wash cold. One of our most beloved seasonal designs.",
    price: 310,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
    shade: "Sand Floral",
    collectionSlug: "womens",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
  },

  // ── The Linen Edit ─────────────────────────────────────────
  {
    id: "BZZ-L-01",
    slug: "the-heritage-linen-shirt",
    name: "The Heritage Linen Shirt",
    description: "Woven at our partner mill in Normandy from long-staple flax. A longer body, slightly dropped shoulders, and a subtle boxy silhouette. The buttons are carved coconut shell. This is the shirt we build everything else around.",
    price: 220,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "linen",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-L-02",
    slug: "linen-wide-leg-trouser",
    name: "Linen Wide-Leg Trouser",
    description: "Our most versatile trouser, cut from heavyweight pure linen in a wide-leg silhouette that works equally for men and women. Elasticated waistband at the back. Two deep side pockets. Washes beautifully and softens with wear.",
    price: 265,
    image: "https://images.unsplash.com/photo-1473966968600-fa801b869a1a?q=80&w=800&auto=format&fit=crop",
    shade: "Natural",
    collectionSlug: "linen",
    category: "trousers",
    sizes: ["XS/S", "S/M", "M/L", "L/XL"],
  },
  {
    id: "BZZ-L-03",
    slug: "linen-camp-collar-shirt",
    name: "Linen Camp Collar Shirt",
    description: "The camp collar shirt is the defining silhouette of a coastal summer. Ours is cut in a mid-weight linen with a subtle herringbone weave, garment-washed twice for an immediate softness. Relaxed fit, falls just below the hip.",
    price: 210,
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop",
    shade: "Stone",
    collectionSlug: "linen",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-L-04",
    slug: "linen-coord-set",
    name: "The Linen Co-ord Set",
    description: "A matching set in garment-washed Belgian linen — a relaxed short-sleeve shirt and wide-leg trouser. Worn together they create an effortlessly put-together look. Sold as a set, each piece can also be worn separately.",
    price: 520,
    image: "https://images.unsplash.com/photo-1558769132-cb1aea458c5e?q=80&w=800&auto=format&fit=crop",
    shade: "Oat",
    collectionSlug: "linen",
    category: "sets",
    sizes: ["S", "M", "L"],
  },
  {
    id: "BZZ-L-05",
    slug: "artisan-linen-blazer",
    name: "Artisan Linen Blazer",
    description: "An unlined, unstructured blazer in a heavier 240gsm linen. The natural texture of the fabric gives it a sculptural quality — it holds its shape without a rigid internal structure. Single-breasted with patch pockets.",
    price: 580,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    shade: "Chalk",
    collectionSlug: "linen",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
  },

  // ── Resort Wear ────────────────────────────────────────────
  {
    id: "BZZ-R-01",
    slug: "the-holiday-kaftan",
    name: "The Holiday Kaftan",
    description: "A floor-length kaftan in a lightweight silk-cotton blend, printed with a subtle all-over botanical motif in ivory and gold. Wide sleeves and a relaxed silhouette. The most elegant cover-up we have ever made.",
    price: 380,
    image: "https://images.unsplash.com/photo-1583496661160-fb5218afa9a0?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory & Gold",
    collectionSlug: "resort",
    category: "kaftans",
    sizes: ["XS/S", "M/L"],
  },
  {
    id: "BZZ-R-02",
    slug: "beach-coverup-dress",
    name: "Beach Cover-Up Dress",
    description: "A semi-sheer cover-up in washed cotton gauze. Oversized and relaxed, with a simple round neck and three-quarter sleeves. Slips easily over a swimsuit and can be belted for a more defined silhouette.",
    price: 245,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    shade: "White",
    collectionSlug: "resort",
    category: "cover-ups",
    sizes: ["XS/S", "M/L"],
  },
  {
    id: "BZZ-R-03",
    slug: "riviera-shorts-set",
    name: "Riviera Shorts Set",
    description: "A matching short-sleeve shirt and tailored short in a terracotta linen-cotton blend. The set is designed to be worn together as a resort look, but each piece works equally well separated. The most confident thing you can pack.",
    price: 310,
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?q=80&w=800&auto=format&fit=crop",
    shade: "Terracotta",
    collectionSlug: "resort",
    category: "sets",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-R-04",
    slug: "marina-linen-coord",
    name: "Marina Linen Co-ord",
    description: "A woven linen two-piece for the waterfront — a relaxed wide-leg trouser and a square-neck, sleeveless top. Both cut from the same ivory linen. The simplest possible answer to 'what to wear on holiday.'",
    price: 445,
    image: "https://images.unsplash.com/photo-1595776613215-fe04b78de7d0?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "resort",
    category: "sets",
    sizes: ["XS", "S", "M", "L"],
  },

  // ── Accessories ────────────────────────────────────────────
  {
    id: "BZZ-A-01",
    slug: "the-estate-raffia-hat",
    name: "The Estate Raffia Hat",
    description: "Handwoven by artisans in Morocco from natural raffia, with a wide brim and structured crown. The interior has a woven ribbon band for comfort and fit. Every hat is unique — minor variations in weave and texture are a hallmark of authentic craft.",
    price: 145,
    image: "https://images.unsplash.com/photo-1521369909029-2afed882baee?q=80&w=800&auto=format&fit=crop",
    shade: "Natural",
    collectionSlug: "accessories",
    category: "hats",
    sizes: ["ONE"],
  },
  {
    id: "BZZ-A-02",
    slug: "coastal-woven-tote",
    name: "Coastal Woven Tote",
    description: "A generous carry-all tote handwoven from natural seagrass with tan leather handles and base. Lined in cotton canvas. The perfect companion for the farmers' market, the beach, or the ferry. Holds everything you need for a day of summer.",
    price: 220,
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?q=80&w=800&auto=format&fit=crop",
    shade: "Natural",
    collectionSlug: "accessories",
    category: "bags",
    sizes: ["ONE"],
  },
  {
    id: "BZZ-A-03",
    slug: "the-riviera-round-bag",
    name: "The Riviera Round Bag",
    description: "A structured round cross-body in hand-stitched vegetable-tanned leather. Adjustable canvas strap. A single inner pocket with a magnetic closure. This is our most iconic accessory — a piece that improves visibly over years of use.",
    price: 310,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?q=80&w=800&auto=format&fit=crop",
    shade: "Tan",
    collectionSlug: "accessories",
    category: "bags",
    sizes: ["ONE"],
  },
  {
    id: "BZZ-A-04",
    slug: "capri-leather-sandals",
    name: "Capri Leather Sandals",
    description: "Handcrafted by a third-generation cobbler in Positano from full-grain leather. Double-buckle ankle strap, cushioned leather insole, natural rubber sole. The longer you wear them, the more they conform to the shape of your foot.",
    price: 285,
    image: "https://images.unsplash.com/photo-1603487742131-4160ec999306?q=80&w=800&auto=format&fit=crop",
    shade: "Cognac",
    collectionSlug: "accessories",
    category: "sandals",
    sizes: ["36", "37", "38", "39", "40", "41", "42"],
  },
  {
    id: "BZZ-A-05",
    slug: "mediterranean-sun-hat",
    name: "Mediterranean Sun Hat",
    description: "A classic wide-brim sun hat in bleached straw with a grosgrain ribbon band. Packable and resilient — it can be rolled for travel and returns to shape immediately. SPF 50+ rated. The hat for every summer occasion.",
    price: 125,
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "accessories",
    category: "hats",
    sizes: ["ONE"],
  },

  // ── Signature Edition ──────────────────────────────────────
  {
    id: "BZZ-S-01",
    slug: "hand-embroidered-linen-dress",
    name: "Hand-Embroidered Linen Dress",
    description: "A floor-length maxi in ivory Belgian linen, hand-embroidered with a botanical motif by artisans in Provence. Each dress takes 14 hours to embroider. No two are identical. Comes with a numbered certificate of authenticity. Edition of 25.",
    price: 890,
    image: "https://images.unsplash.com/photo-1469334031218-e382a71b716b?q=80&w=800&auto=format&fit=crop",
    shade: "Ivory",
    collectionSlug: "signature",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-S-02",
    slug: "artisan-silk-shirt",
    name: "Artisan Silk Shirt",
    description: "A relaxed shirt in a 22-momme mulberry silk, woven exclusively for Lyall & Lotus by a 200-year-old mill in Como. Camp collar, drop shoulder, and a deliberate oversized cut. Hand wash only. Numbered edition of 20 per colourway.",
    price: 750,
    image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?q=80&w=800&auto=format&fit=crop",
    shade: "Champagne",
    collectionSlug: "signature",
    category: "shirts",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-S-03",
    slug: "heritage-linen-blazer",
    name: "Heritage Linen Blazer",
    description: "An unstructured single-breasted blazer in a 320gsm stone-coloured linen, woven on century-old looms in Normandy. The fabric is dense enough to hold a sculptural silhouette without any internal structure. Hand-sewn throughout. Edition of 15.",
    price: 1200,
    image: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?q=80&w=800&auto=format&fit=crop",
    shade: "Stone",
    collectionSlug: "signature",
    category: "jackets",
    sizes: ["S", "M", "L", "XL"],
  },
  {
    id: "BZZ-S-04",
    slug: "the-portofino-silk-dress",
    name: "The Portofino Silk Dress",
    description: "A bias-cut maxi in a champagne silk charmeuse that moves with extraordinary fluidity. Adjustable spaghetti straps and a deep V-back. The silk is sourced from a single family-owned sericulture estate in Jiangsu. Edition of 12.",
    price: 1100,
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop",
    shade: "Champagne",
    collectionSlug: "signature",
    category: "dresses",
    sizes: ["XS", "S", "M", "L"],
  },
  {
    id: "BZZ-S-05",
    slug: "hand-woven-linen-suit",
    name: "Hand-Woven Linen Suit",
    description: "A matched blazer and trouser in a hand-loomed linen from a Breton weaving cooperative. The weave creates a subtle texture invisible in photographs but immediately apparent to the touch. Each set is numbered. Produced in an edition of 10.",
    price: 1550,
    image: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=800&auto=format&fit=crop",
    shade: "Natural",
    collectionSlug: "signature",
    category: "suits",
    sizes: ["S", "M", "L"],
  },
];

// ─────────────────────────────────────────────────────────────
//  Derived exports
// ─────────────────────────────────────────────────────────────
export const COLLECTIONS: Collection[] = COLLECTIONS_DATA.map((c) => ({
  ...c,
  productCount: PRODUCTS.filter((p) => p.collectionSlug === c.slug).length,
}));

export function getCollectionBySlug(slug: string): Collection | undefined {
  return COLLECTIONS.find((c) => c.slug === slug);
}

export function getProductsByCollection(
  collectionSlug: string,
  options?: { search?: string; category?: string; minPrice?: number; maxPrice?: number }
): Product[] {
  return PRODUCTS.filter((p) => {
    if (p.collectionSlug !== collectionSlug) return false;
    if (options?.search) {
      const q = options.search.toLowerCase();
      if (!p.name.toLowerCase().includes(q) && !p.shade.toLowerCase().includes(q)) return false;
    }
    if (options?.category && p.category !== options.category) return false;
    if (options?.minPrice !== undefined && p.price < options.minPrice) return false;
    if (options?.maxPrice !== undefined && p.price > options.maxPrice) return false;
    return true;
  });
}

export function getCategoriesForCollection(collectionSlug: string): string[] {
  const products = getProductsByCollection(collectionSlug);
  return [...new Set(products.map((p) => p.category))].sort();
}

/** Featured products for the homepage — a restrained men's summer wardrobe. */
const FEATURED_PRODUCT_IDS = ["BZZ-M-01", "BZZ-M-03", "BZZ-M-02", "BZZ-M-05"];

export function getTrendingProducts(): Product[] {
  return FEATURED_PRODUCT_IDS
    .map((id) => PRODUCTS.find((p) => p.id === id))
    .filter((p): p is Product => p != null);
}

/** Search products across all collections. */
export function searchProducts(query: string): Product[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase().trim();
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.shade.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}
