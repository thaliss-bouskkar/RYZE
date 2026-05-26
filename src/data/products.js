/**
 * RYZE HUB — Complete Product Catalog
 * All images served from /public/ — real local files, no fallbacks needed
 *
 * Categories:
 *   supplements      → /Supplements/
 *   sportswear-man   → /Sportswear man/
 *   sportswear-woman → /Sportswear woman/
 *   equipment        → /Equipment/
 *   accessoire       → /accessoire/
 */

/* ─────────────────────────────────────────────────────────────
   CATEGORY METADATA
───────────────────────────────────────────────────────────── */
export const CATEGORIES = [
  {
    slug: 'supplements',
    label: 'Supplements',
    description: 'Premium protein, pre-workout & recovery formulas',
    icon: '🧪',
    color: '#caff00',
    heroImage: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38.jpeg',
  },
  {
    slug: 'sportswear',
    label: 'Sportswear Collection',
    description: 'High-performance apparel for Men & Women',
    icon: '👕',
    color: '#caff00',
    heroImage: '/Sportswear man/s1.jpeg',
  },
  {
    slug: 'equipment',
    label: 'Fitness Equipment',
    description: 'Professional-grade gym equipment for every goal',
    icon: '🏋️',
    color: '#caff00',
    heroImage: '/Equipment/e3.jpeg',
  },
  {
    slug: 'accessoire',
    label: 'Gym Accessories',
    description: 'Essential accessories to complete your setup',
    icon: '🎽',
    color: '#caff00',
    heroImage: '/accessoire/1.jpeg',
  },
]

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.slug, c]))

/* ─────────────────────────────────────────────────────────────
   PRODUCTS — ALL 40 items mapped to real local images
───────────────────────────────────────────────────────────── */
export const PRODUCTS = [

  /* ══════════════════════════════
     SUPPLEMENTS  (10 products)
  ══════════════════════════════ */
  {
    id: 'sup-01', categorySlug: 'supplements',
    name: 'RYZE Whey Protein', subtitle: 'Chocolate Fudge · 2kg',
    price: 89.99, originalPrice: 109.99, badge: 'BEST SELLER', rating: 4.9, reviews: 2341,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38.jpeg',
  },
  {
    id: 'sup-02', categorySlug: 'supplements',
    name: 'Pre-Workout Ignite', subtitle: 'Berry Blast · 300g',
    price: 54.99, originalPrice: 69.99, badge: 'NEW', rating: 4.7, reviews: 981,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38 (1).jpeg',
  },
  {
    id: 'sup-03', categorySlug: 'supplements',
    name: 'BCAA Recovery Complex', subtitle: 'Watermelon · 30 Servings',
    price: 39.99, originalPrice: 54.99, badge: 'TOP RATED', rating: 4.8, reviews: 1540,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38 (2).jpeg',
  },
  {
    id: 'sup-04', categorySlug: 'supplements',
    name: 'Creatine Monohydrate', subtitle: 'Pure Formula · 500g',
    price: 29.99, originalPrice: 44.99, badge: 'SALE', rating: 4.9, reviews: 3201,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38 (3).jpeg',
  },
  {
    id: 'sup-05', categorySlug: 'supplements',
    name: 'Mass Gainer Pro', subtitle: 'Chocolate · 3kg',
    price: 74.99, originalPrice: 94.99, badge: 'POPULAR', rating: 4.6, reviews: 887,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.38 (4).jpeg',
  },
  {
    id: 'sup-06', categorySlug: 'supplements',
    name: 'Omega-3 Fish Oil', subtitle: 'High Potency · 90 Caps',
    price: 24.99, originalPrice: 34.99, badge: 'NEW', rating: 4.7, reviews: 654,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.39.jpeg',
  },
  {
    id: 'sup-07', categorySlug: 'supplements',
    name: 'Vitamin D3 + K2', subtitle: 'Immune Support · 60 Caps',
    price: 19.99, originalPrice: 29.99, badge: 'SALE', rating: 4.8, reviews: 1120,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.39 (1).jpeg',
  },
  {
    id: 'sup-08', categorySlug: 'supplements',
    name: 'Electrolyte Mix', subtitle: 'Hydration · 40 Servings',
    price: 34.99, originalPrice: 49.99, badge: 'TOP RATED', rating: 4.9, reviews: 2004,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.39 (2).jpeg',
  },
  {
    id: 'sup-09', categorySlug: 'supplements',
    name: 'L-Glutamine Recovery', subtitle: 'Pure · 400g',
    price: 27.99, originalPrice: 39.99, badge: 'NEW', rating: 4.6, reviews: 432,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.39 (3).jpeg',
  },
  {
    id: 'sup-10', categorySlug: 'supplements',
    name: 'ZMA Night Formula', subtitle: 'Sleep & Recovery · 90 Caps',
    price: 22.99, originalPrice: 32.99, badge: 'POPULAR', rating: 4.7, reviews: 789,
    image: '/Supplements/WhatsApp Image 2026-05-26 at 15.37.39 (4).jpeg',
  },

  /* ══════════════════════════════
     SPORTSWEAR MEN  (8 products)
  ══════════════════════════════ */
  {
    id: 'sm-01', categorySlug: 'sportswear', gender: 'Men',
    name: 'Elite Training Tee', subtitle: 'Men · Dry-Fit Tech',
    price: 49.99, originalPrice: 69.99, badge: 'NEW DROP', rating: 4.7, reviews: 876,
    image: '/Sportswear man/s1.jpeg',
  },
  {
    id: 'sm-02', categorySlug: 'sportswear', gender: 'Men',
    name: 'Performance Shorts', subtitle: 'Men · 7" Inseam',
    price: 44.99, originalPrice: 59.99, badge: 'BEST SELLER', rating: 4.8, reviews: 1123,
    image: '/Sportswear man/s2.jpeg',
  },
  {
    id: 'sm-03', categorySlug: 'sportswear', gender: 'Men',
    name: 'RYZE Hoodie', subtitle: 'Men · Fleece Oversized',
    price: 79.99, originalPrice: 99.99, badge: 'NEW', rating: 4.6, reviews: 543,
    image: '/Sportswear man/s3.jpeg',
  },
  {
    id: 'sm-04', categorySlug: 'sportswear', gender: 'Men',
    name: 'Compression Tights', subtitle: 'Men · Pro Series',
    price: 59.99, originalPrice: 79.99, badge: 'TOP RATED', rating: 4.9, reviews: 2087,
    image: '/Sportswear man/s4.jpeg',
  },
  {
    id: 'sm-05', categorySlug: 'sportswear', gender: 'Men',
    name: 'Training Joggers', subtitle: 'Men · Tapered Fit',
    price: 64.99, originalPrice: 84.99, badge: 'POPULAR', rating: 4.7, reviews: 765,
    image: '/Sportswear man/s5.jpeg',
  },
  {
    id: 'sm-06', categorySlug: 'sportswear', gender: 'Men',
    name: 'Tank Top Pro', subtitle: 'Men · Ultra Lightweight',
    price: 34.99, originalPrice: 49.99, badge: 'SALE', rating: 4.6, reviews: 432,
    image: '/Sportswear man/s6.jpeg',
  },
  {
    id: 'sm-07', categorySlug: 'sportswear', gender: 'Men',
    name: 'Zip-Up Jacket', subtitle: 'Men · Windproof Shell',
    price: 89.99, originalPrice: 119.99, badge: 'NEW', rating: 4.8, reviews: 321,
    image: '/Sportswear man/s7.jpeg',
  },
  {
    id: 'sm-08', categorySlug: 'sportswear', gender: 'Men',
    name: 'Running Shorts', subtitle: 'Men · 2-in-1 Liner',
    price: 39.99, originalPrice: 54.99, badge: 'POPULAR', rating: 4.7, reviews: 654,
    image: '/Sportswear man/s8.jpeg',
  },

  /* ══════════════════════════════
     SPORTSWEAR WOMEN  (7 products)
  ══════════════════════════════ */
  {
    id: 'sw-01', categorySlug: 'sportswear', gender: 'Women',
    name: 'Sports Bra Elite', subtitle: 'Women · High Support',
    price: 49.99, originalPrice: 64.99, badge: 'BEST SELLER', rating: 4.9, reviews: 3210,
    image: '/Sportswear woman/w1.jpeg',
  },
  {
    id: 'sw-02', categorySlug: 'sportswear', gender: 'Women',
    name: 'Seamless Leggings', subtitle: 'Women · High Waist',
    price: 64.99, originalPrice: 84.99, badge: 'TOP RATED', rating: 4.9, reviews: 2087,
    image: '/Sportswear woman/w2.jpeg',
  },
  {
    id: 'sw-03', categorySlug: 'sportswear', gender: 'Women',
    name: 'Flow Yoga Set', subtitle: 'Women · 2-Piece',
    price: 89.99, originalPrice: 119.99, badge: 'NEW DROP', rating: 4.8, reviews: 987,
    image: '/Sportswear woman/w3.jpeg',
  },
  {
    id: 'sw-04', categorySlug: 'sportswear', gender: 'Women',
    name: 'Training Tank', subtitle: 'Women · Racerback',
    price: 34.99, originalPrice: 49.99, badge: 'SALE', rating: 4.7, reviews: 1543,
    image: '/Sportswear woman/w4.jpeg',
  },
  {
    id: 'sw-05', categorySlug: 'sportswear', gender: 'Women',
    name: 'Zip Sports Jacket', subtitle: 'Women · Slim Fit',
    price: 79.99, originalPrice: 99.99, badge: 'NEW', rating: 4.6, reviews: 432,
    image: '/Sportswear woman/w5.jpeg',
  },
  {
    id: 'sw-06', categorySlug: 'sportswear', gender: 'Women',
    name: 'Biker Shorts', subtitle: 'Women · 6" Inseam',
    price: 39.99, originalPrice: 54.99, badge: 'POPULAR', rating: 4.8, reviews: 2341,
    image: '/Sportswear woman/w6.jpeg',
  },
  {
    id: 'sw-07', categorySlug: 'sportswear', gender: 'Women',
    name: 'Cropped Hoodie', subtitle: 'Women · Oversized Fit',
    price: 69.99, originalPrice: 89.99, badge: 'TOP RATED', rating: 4.9, reviews: 1876,
    image: '/Sportswear woman/w7.jpeg',
  },

  /* ══════════════════════════════
     EQUIPMENT  (9 products)
  ══════════════════════════════ */
  {
    id: 'eq-01', categorySlug: 'equipment',
    name: 'Pro Resistance Bands', subtitle: 'Set of 5 · Heavy Duty',
    price: 34.99, originalPrice: 49.99, badge: 'TOP RATED', rating: 4.8, reviews: 1204,
    image: '/Equipment/e1.jpeg',
  },
  {
    id: 'eq-02', categorySlug: 'equipment',
    name: 'Adjustable Dumbbell', subtitle: '5–52.5 lbs · Space Saving',
    price: 249.99, originalPrice: 319.99, badge: 'PREMIUM', rating: 4.9, reviews: 789,
    image: '/Equipment/e2.jpeg',
  },
  {
    id: 'eq-03', categorySlug: 'equipment',
    name: 'Pull-Up Bar Pro', subtitle: 'Door Frame · No Screws',
    price: 44.99, originalPrice: 64.99, badge: 'BEST SELLER', rating: 4.7, reviews: 965,
    image: '/Equipment/e3.jpeg',
  },
  {
    id: 'eq-04', categorySlug: 'equipment',
    name: 'Kettlebell 24kg', subtitle: 'Cast Iron · Powder Coat',
    price: 69.99, originalPrice: 89.99, badge: 'SALE', rating: 4.8, reviews: 1532,
    image: '/Equipment/e4.jpeg',
  },
  {
    id: 'eq-05', categorySlug: 'equipment',
    name: 'Olympic Barbell', subtitle: '20kg · Chrome Finish',
    price: 189.99, originalPrice: 249.99, badge: 'PREMIUM', rating: 4.9, reviews: 543,
    image: '/Equipment/e5.jpeg',
  },
  {
    id: 'eq-06', categorySlug: 'equipment',
    name: 'Weight Plates Set', subtitle: '20kg · Rubberized',
    price: 129.99, originalPrice: 169.99, badge: 'POPULAR', rating: 4.7, reviews: 876,
    image: '/Equipment/e6.jpeg',
  },
  {
    id: 'eq-07', categorySlug: 'equipment',
    name: 'Ab Roller Pro', subtitle: 'Double Wheel · Non-Slip',
    price: 24.99, originalPrice: 39.99, badge: 'SALE', rating: 4.6, reviews: 2109,
    image: '/Equipment/e7.jpeg',
  },
  {
    id: 'eq-08', categorySlug: 'equipment',
    name: 'Speed Jump Rope', subtitle: 'Steel Cable · Adjustable',
    price: 19.99, originalPrice: 29.99, badge: 'NEW', rating: 4.8, reviews: 3201,
    image: '/Equipment/e8.jpeg',
  },
  {
    id: 'eq-09', categorySlug: 'equipment',
    name: 'Flat Bench Press', subtitle: 'Adjustable · 300kg Capacity',
    price: 149.99, originalPrice: 199.99, badge: 'PREMIUM', rating: 4.9, reviews: 432,
    image: '/Equipment/e9.jpeg',
  },

  /* ══════════════════════════════
     ACCESSORIES  (6 products)
  ══════════════════════════════ */
  {
    id: 'ac-01', categorySlug: 'accessoire',
    name: 'Lifting Straps Pro', subtitle: 'Neoprene · Wrist Support',
    price: 24.99, originalPrice: 39.99, badge: 'SALE', rating: 4.6, reviews: 543,
    image: '/accessoire/1.jpeg',
  },
  {
    id: 'ac-02', categorySlug: 'accessoire',
    name: 'Gym Chalk Block', subtitle: '8-Pack · Magnesium Carbonate',
    price: 14.99, originalPrice: 22.99, badge: 'POPULAR', rating: 4.9, reviews: 2210,
    image: '/accessoire/2.jpeg',
  },
  {
    id: 'ac-03', categorySlug: 'accessoire',
    name: 'Shaker Bottle 900ml', subtitle: 'BPA Free · Leak Proof',
    price: 19.99, originalPrice: 29.99, badge: 'NEW', rating: 4.7, reviews: 1887,
    image: '/accessoire/3.jpeg',
  },
  {
    id: 'ac-04', categorySlug: 'accessoire',
    name: 'Foam Roller Pro', subtitle: 'Deep Tissue · 60cm',
    price: 34.99, originalPrice: 49.99, badge: 'TOP RATED', rating: 4.8, reviews: 976,
    image: '/accessoire/4.jpeg',
  },
  {
    id: 'ac-05', categorySlug: 'accessoire',
    name: 'Gym Gloves Elite', subtitle: 'Full Grip · Padded Palm',
    price: 22.99, originalPrice: 34.99, badge: 'BEST SELLER', rating: 4.8, reviews: 1432,
    image: '/accessoire/5.jpeg',
  },
  {
    id: 'ac-06', categorySlug: 'accessoire',
    name: 'Knee Sleeves Pair', subtitle: '7mm Neoprene · IPF Legal',
    price: 39.99, originalPrice: 59.99, badge: 'PREMIUM', rating: 4.9, reviews: 876,
    image: '/accessoire/6.jpeg',
  },
]
