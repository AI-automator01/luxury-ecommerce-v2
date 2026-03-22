/* -------------------------------------------------------------------------- */
/*  Shared admin product data — consumed by the products table, search bar,  */
/*  and the storefront Product Detail Page (/products/[id])                  */
/* -------------------------------------------------------------------------- */

export interface AdminProduct {
  id: string
  name: string
  category: string
  price: number
  status: 'Active' | 'Draft'
  thumbnail: string
  description?: string
  main_image_url?: string
  gallery?: string[]
  sizes?: string[]
}

export const ADMIN_PRODUCTS: AdminProduct[] = [
  {
    id: 'prod_001',
    name: 'Minimalist Linen Shirt',
    category: 'Apparel',
    price: 1250,
    status: 'Active',
    thumbnail: '/images/products/linen-shirt-1.jpg',
    main_image_url: '/images/products/linen-shirt-1.jpg',
    gallery: [
      '/images/products/linen-shirt-1.jpg',
      '/images/products/linen-shirt-2.jpg',
      '/images/products/linen-shirt-3.jpg',
    ],
    description:
      'Crafted from single-origin Belgian linen, this shirt embodies the quiet luxury of considered living. The relaxed, boxy silhouette is cut to drape effortlessly while the mother-of-pearl buttons and hand-stitched collar lend a subtle artisanal refinement. Breathable across all seasons, it transitions seamlessly from a leisurely morning at home to an evening gathering. Pre-washed for softness from the first wear.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod_002',
    name: 'Handcrafted Ceramic Vase',
    category: 'Home',
    price: 890,
    status: 'Active',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Each vase is wheel-thrown and hand-glazed by a master ceramicist in Okinawa, ensuring no two pieces are identical. The raw volcanic clay body is fired at high temperature for structural integrity while the celadon glaze pooling at the base creates an organic luminosity unique to the craft.',
    sizes: [],
  },
  {
    id: 'prod_003',
    name: 'Organic Cotton Throw',
    category: 'Home',
    price: 1450,
    status: 'Draft',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Woven on century-old jacquard looms in the Atlas Mountains, this throw uses GOTS-certified organic cotton in a timeless herringbone weave. Oversized and generously weighted, it layers beautifully over a sofa or bed and softens with every wash.',
    sizes: ['One Size'],
  },
  {
    id: 'prod_004',
    name: 'Walnut Side Table',
    category: 'Furniture',
    price: 4200,
    status: 'Active',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Solid American black walnut, hand-selected for its grain, is shaped by our Trinidad-based woodworkers into a study in restraint. The floating top and tapered legs are joined with traditional mortise-and-tenon joinery—no metal fasteners—and finished in a hard-wax oil that deepens the wood\'s natural warmth over time.',
    sizes: [],
  },
  {
    id: 'prod_005',
    name: 'Merino Wool Cardigan',
    category: 'Apparel',
    price: 2100,
    status: 'Active',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Knitted from superfine 17.5-micron Merino sourced from family-run farms in the Southern Alps, this cardigan offers exceptional softness without pilling. The relaxed drop-shoulder silhouette and ribbed cuffs are designed to wear for decades, not seasons.',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
  },
  {
    id: 'prod_006',
    name: 'Brass Desk Lamp',
    category: 'Lighting',
    price: 1680,
    status: 'Draft',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Solid unlacquered brass develops a living patina that tells the story of years of use. The fully articulated arm and weighted marble base allow precise positioning while the warm diffused LED bulb emits a reading-optimised 2700K light. Entirely hand-assembled in our Port of Spain atelier.',
    sizes: [],
  },
  {
    id: 'prod_007',
    name: 'Japanese Stoneware Set',
    category: 'Home',
    price: 780,
    status: 'Active',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'A four-piece set of cups and a teapot produced in the Bizen tradition, where the clay itself—rich with minerals from the Kibune River—becomes the ornament. No glaze is applied; instead, ash deposits during the wood-firing process create a spectrum of warm ochres, greys, and honey tones across each piece.',
    sizes: [],
  },
  {
    id: 'prod_008',
    name: 'Cashmere Scarf',
    category: 'Accessories',
    price: 950,
    status: 'Active',
    thumbnail: '/placeholder.svg?height=64&width=64',
    main_image_url: '/placeholder.svg?height=600&width=600',
    gallery: ['/placeholder.svg?height=600&width=600'],
    description:
      'Spun from Grade A Mongolian cashmere and woven in Scotland on heritage looms, this scarf is the ultimate in understated warmth. At a generous 200 × 70 cm with hand-knotted fringe, it wraps and drapes in equal measure. Offered in a curated palette of neutral tones that carry through every season.',
    sizes: ['One Size'],
  },
]

export function formatTTD(price: number) {
  return new Intl.NumberFormat('en-TT', {
    style: 'currency',
    currency: 'TTD',
    minimumFractionDigits: 0,
  }).format(price)
}
