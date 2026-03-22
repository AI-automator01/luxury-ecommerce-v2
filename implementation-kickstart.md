# Veridian Luxury E-Commerce — Implementation Kickstart

> A comprehensive reference for the v0-generated codebase. Covers architecture, design system, state management, data models, and the full component inventory as built.

---

## 1. Project Architecture

```
veridian-ecommerce/
├── app/
│   ├── layout.tsx                    # Root layout: fonts, CartProvider, Analytics, metadata
│   ├── page.tsx                      # Homepage (Header, Hero, FeaturedProducts, StoreFooter)
│   ├── globals.css                   # Tailwind v4 @import, :root tokens, @theme inline, @layer base
│   ├── collections/
│   │   └── page.tsx                  # PLP — 12 products, client-side filter + sort
│   ├── products/
│   │   └── minimalist-linen-shirt/
│   │       └── page.tsx              # PDP — static route (dynamic route pattern to follow)
│   ├── cart/
│   │   └── page.tsx                  # Full cart page
│   ├── checkout/
│   │   └── page.tsx                  # Multi-step checkout (Information → Shipping → Payment)
│   └── admin/
│       ├── layout.tsx                # Admin metadata only (no shared sidebar component yet)
│       ├── page.tsx                  # Product table with search, pagination, delete confirm
│       ├── dashboard/
│       │   └── page.tsx              # Stats cards, Recharts area chart, best sellers, media library
│       └── products/
│           └── new/
│               └── page.tsx          # Add product form (drag-drop upload, pricing, visibility)
├── components/
│   ├── ui/                           # shadcn/ui primitives (see Section 2)
│   ├── header.tsx                    # Sticky glassmorphism nav, announcement bar, search, mobile Sheet
│   ├── hero.tsx                      # Split-screen hero with stats strip
│   ├── featured-products.tsx         # Homepage product grid
│   ├── plp-filters.tsx               # Sidebar filter panel (categories, price range, sort)
│   ├── plp-product-card.tsx          # PLP product card with quick-add
│   ├── pdp-gallery.tsx               # Main image + thumbnail switcher
│   ├── pdp-buy-box.tsx               # Size/colour selectors, add-to-cart, sticky on desktop
│   ├── cart-drawer.tsx               # Slide-out cart Sheet (high z-index)
│   ├── store-footer.tsx              # Dark 4-column footer (canonical footer)
│   ├── footer.tsx                    # Legacy — use store-footer.tsx instead
│   ├── site-footer.tsx               # Legacy — use store-footer.tsx instead
│   ├── theme-provider.tsx            # next-themes provider (optional dark mode)
│   └── checkout/
│       ├── checkout-flow.tsx         # Orchestrates multi-step checkout
│       ├── checkout-stepper.tsx      # Step indicator UI
│       ├── information-step.tsx      # Contact + shipping address form
│       ├── shipping-step.tsx         # Shipping method selection
│       ├── payment-step.tsx          # Payment details form
│       └── order-summary.tsx         # Order summary sidebar
├── context/
│   └── cart-context.tsx              # CartProvider + useCart hook (React Context + useReducer)
├── public/
│   ├── images/                       # Product photography referenced in PLP/PDP/cart
│   ├── icon.svg                      # SVG favicon
│   ├── icon-light-32x32.png          # Light-mode favicon
│   ├── icon-dark-32x32.png           # Dark-mode favicon
│   └── apple-icon.png
├── next.config.mjs                   # ignoreBuildErrors: true, images.unoptimized: true
├── tsconfig.json
├── package.json                      # Next.js 16.2, React 19.2, Tailwind v4, shadcn/ui
└── pnpm-lock.yaml
```

**Key notes:**
- `components/footer.tsx` and `components/site-footer.tsx` are legacy files. Use `store-footer.tsx` for all new work.
- The admin sidebar is duplicated inline in each admin page. There is no shared admin layout component yet — this is a known gap.
- All product data is currently mock/static (hardcoded arrays). There is no database or CMS integration.
- PDP is a static route (`/products/minimalist-linen-shirt`). Migrating to `/products/[slug]/page.tsx` is the next structural step.

---

## 2. Package Versions

```json
{
  "next": "16.2.0",
  "react": "19.2.4",
  "react-dom": "19.2.4",
  "typescript": "5.7.3",
  "tailwindcss": "^4.2.0",
  "@tailwindcss/postcss": "^4.2.0",
  "tw-animate-css": "1.3.3",
  "lucide-react": "^0.564.0",
  "recharts": "2.15.0",
  "next-themes": "^0.4.6",
  "@vercel/analytics": "1.6.1",
  "react-hook-form": "^7.54.1",
  "@hookform/resolvers": "^3.9.1",
  "zod": "^3.24.1",
  "sonner": "^1.7.1",
  "embla-carousel-react": "8.6.0",
  "vaul": "^1.1.2",
  "cmdk": "1.1.1",
  "date-fns": "4.1.0"
}
```

Package manager: **pnpm**

---

## 3. Shared UI Library (shadcn/ui Components)

### Installed Primitives

| Component | Key Usage |
|-----------|-----------|
| `Accordion` | PDP product details, FAQ |
| `AlertDialog` | Admin delete confirmations |
| `Badge` | PLP "New" tag, admin product status, best-seller stock status |
| `Breadcrumb` | PDP navigation trail |
| `Button` | All CTAs, icon buttons (supports `size="icon-sm"` custom variant) |
| `Card / CardContent / CardHeader` | Admin dashboard stats, form sections |
| `Carousel` | Available (embla-carousel-react) |
| `Chart / ChartContainer` | Admin dashboard area chart (Recharts wrapper) |
| `Checkbox` | PLP category filters |
| `Dialog` | Available for modals |
| `Drawer` | Available (vaul) |
| `DropdownMenu` | Available |
| `Input` | Search bars, form fields, admin forms |
| `Label` | Form accessibility |
| `NavigationMenu` | Available |
| `Pagination` | Admin product table |
| `Progress` | Available |
| `RadioGroup` | Checkout shipping method |
| `ScrollArea` | Cart drawer item list |
| `Select` | PDP size/colour, PLP sort, admin category |
| `Separator` | Visual dividers throughout |
| `Sheet` | Header mobile nav, cart drawer, PLP mobile filters |
| `Skeleton` | Available for loading states |
| `Slider` | PLP price range filter |
| `Sonner` | Toast notifications |
| `Switch` | Admin product status / featured toggles |
| `Table` | Admin product table |
| `Tabs` | Available |
| `Textarea` | Admin add-product description |
| `Tooltip` | Available |

### Custom UI Components

| Component | Location | Purpose |
|-----------|----------|---------|
| `button-group` | `components/ui/button-group.tsx` | Grouped button wrapper |
| `empty` | `components/ui/empty.tsx` | Empty state layout |
| `field` | `components/ui/field.tsx` | Form field wrapper with label + error |
| `input-group` | `components/ui/input-group.tsx` | Input with prefix/suffix slots |
| `item` | `components/ui/item.tsx` | Generic list item primitive |
| `kbd` | `components/ui/kbd.tsx` | Keyboard shortcut display |
| `spinner` | `components/ui/spinner.tsx` | Loading spinner |
| `use-mobile` | `components/ui/use-mobile.tsx` | Responsive breakpoint hook (also at `hooks/`) |

---

## 4. Global Styles & Design Tokens

### Colour System (`app/globals.css`)

All colours use OKLCH for perceptual uniformity:

```css
:root {
  /* Neutrals */
  --background:          oklch(0.985 0.004 90);   /* Warm off-white */
  --foreground:          oklch(0.13  0.006 60);   /* Near-black ink */
  --card:                oklch(0.985 0.004 90);
  --card-foreground:     oklch(0.13  0.006 60);
  --muted:               oklch(0.93  0.005 90);   /* Light grey surface */
  --muted-foreground:    oklch(0.5   0.008 60);   /* Mid-grey text */
  --secondary:           oklch(0.95  0.004 90);
  --secondary-foreground:oklch(0.13  0.006 60);
  --accent:              oklch(0.95  0.004 90);
  --accent-foreground:   oklch(0.13  0.006 60);
  --border:              oklch(0.88  0.005 80);
  --input:               oklch(0.88  0.005 80);
  --destructive:         oklch(0.577 0.245 27.325);

  /* Brand */
  --veridian:            oklch(0.6   0.13  155);  /* #006341 equivalent */
  --veridian-foreground: oklch(0.985 0     0);    /* White on green */
  --ring:                oklch(0.6   0.12  155);  /* Focus ring */

  /* Footer surface */
  --footer-bg:           oklch(0.12  0.006 55);
  --footer-foreground:   oklch(0.85  0.004 80);
  --footer-muted:        oklch(0.5   0.008 60);
  --footer-border:       oklch(0.22  0.006 55);

  /* Recharts chart palette */
  --chart-1: oklch(0.646 0.222 41.116);
  --chart-2: oklch(0.6   0.118 184.704);
  --chart-3: oklch(0.398 0.07  227.392);
  --chart-4: oklch(0.828 0.189 84.429);
  --chart-5: oklch(0.769 0.188 70.08);

  /* Sidebar tokens (shadcn sidebar pattern) */
  --sidebar: oklch(0.985 0.004 90);
  /* ... (mirrors background/foreground/muted tokens) */

  --radius: 0.25rem;  /* Squared-off aesthetic throughout */
}
```

All tokens are exposed to Tailwind in `@theme inline` (e.g. `bg-veridian`, `text-veridian-foreground`, `bg-footer-bg`).

### Typography

| Role | Font | Tailwind class |
|------|------|---------------|
| Headings | Playfair Display (400, 500, 600, 700) | `font-serif` |
| Body / UI | Geist | `font-sans` |
| Mono / SKUs | Geist Mono | `font-mono` |

Fonts are loaded via `next/font/google` in `app/layout.tsx` using CSS variables (`--font-geist-sans`, `--font-playfair`, `--font-geist-mono`) then mapped in `@theme inline`.

### Spacing & Border Radius

- Container: `max-w-7xl` with `px-5 md:px-8` horizontal padding
- Border radius: `--radius: 0.25rem` → all `rounded-*` utilities derive from this
- Buttons and inputs use `rounded-none` or `rounded-sm` to maintain the squared luxury aesthetic
- Tracking labels: `text-[0.65rem] tracking-[0.18em] uppercase` for UI category labels

### Glassmorphism Pattern

Applied to the sticky header and admin sidebar:

```tsx
className="bg-background/60 backdrop-blur-xl border-r border-border"
```

On cards and buy box:

```tsx
className="bg-background/70 backdrop-blur-xl backdrop-saturate-150 border border-border/40"
```

---

## 5. State Management — Cart Store

Implemented in `context/cart-context.tsx` using React Context + useReducer. No external library required.

### CartItem Type

```typescript
export interface CartItem {
  id: string        // Unique per variant: "vrd-ls-001-m-stone"
  slug: string      // For linking: "minimalist-linen-shirt"
  name: string      // Display name
  variant: string   // Human-readable: "Size: M / Colour: Stone"
  price: number     // Unit price (TTD)
  image: string     // Thumbnail path: "/images/pdp-01.jpg"
  imageAlt: string  // Accessibility alt text
  quantity: number  // Cart quantity
}
```

### CartContext API

```typescript
interface CartContextValue {
  items: CartItem[]
  drawerOpen: boolean
  totalItems: number    // Sum of all quantities
  subtotal: number      // Sum of price × quantity

  addItem: (item: Omit<CartItem, 'quantity'>) => void   // Auto-increments if duplicate id
  removeItem: (id: string) => void
  updateQty: (id: string, quantity: number) => void     // Removes item if quantity < 1
  openDrawer: () => void
  closeDrawer: () => void
}
```

### Usage

```tsx
'use client'
import { useCart } from '@/context/cart-context'

function AddToCartButton({ product }: { product: Product }) {
  const { addItem } = useCart()

  return (
    <button onClick={() => addItem({
      id: `${product.id}-${selectedSize}-${selectedColour}`,
      slug: product.slug,
      name: product.name,
      variant: `Size: ${selectedSize} / Colour: ${selectedColour}`,
      price: product.price,
      image: product.images[0],
      imageAlt: product.name,
    })}>
      Add to Bag
    </button>
  )
}
```

**Note:** The initial state in `CartProvider` seeds two demo items so the cart drawer looks populated on first open. Remove these from `INITIAL_STATE` before production.

### Cart Data Flow

```
PDP / PLP → addItem() → CartContext (useReducer)
                              │
              ┌───────────────┼───────────────┐
              ▼               ▼               ▼
          Header          CartDrawer       Checkout
        (totalItems)        (items)        (subtotal)
```

---

## 6. Data Modeling

### Product Type (PLP / PDP)

```typescript
// Used by PlpProductCard (plp-product-card.tsx)
export interface Product {
  id: string
  name: string
  category: string
  price: number
  material: string
  colors: number
  image: string           // Single hero image for PLP card
  slug: string
  isNew?: boolean
}
```

### Admin Product Type

```typescript
// Used by admin/page.tsx
interface Product {
  id: string              // "prod_001"
  name: string
  category: string
  price: number           // TTD
  status: 'Active' | 'Draft'
  thumbnail: string
}
```

### Example Product (PLP)

```typescript
{
  id: '1',
  name: 'Minimalist Linen Shirt',
  category: 'Apparel',
  price: 145,
  material: 'Belgian Linen',
  colors: 3,
  image: '/images/pdp-01.jpg',
  slug: 'minimalist-linen-shirt',
  isNew: true,
}
```

### PLP Filter & Sort State

```typescript
interface Filters {
  categories: string[]     // e.g. ['apparel', 'ceramics'] — lowercase
  priceRange: [number, number]   // default [0, 500]
  sortBy: 'featured' | 'price-asc' | 'price-desc' | 'newest' | 'name-asc'
}
```

---

## 7. Page & Route Inventory

| Route | File | Type | Status |
|-------|------|------|--------|
| `/` | `app/page.tsx` | RSC | Done |
| `/collections` | `app/collections/page.tsx` | Client | Done — 12 mock products |
| `/products/minimalist-linen-shirt` | `app/products/minimalist-linen-shirt/page.tsx` | Client | Done — static route |
| `/cart` | `app/cart/page.tsx` | Client | Done |
| `/checkout` | `app/checkout/page.tsx` | Client | Done — multi-step UI only |
| `/admin` | `app/admin/page.tsx` | Client | Done — product table |
| `/admin/dashboard` | `app/admin/dashboard/page.tsx` | Client | Done — stats, chart, media |
| `/admin/products/new` | `app/admin/products/new/page.tsx` | Client | Done — form UI only |
| `/admin/orders` | — | — | Not yet built |
| `/admin/settings` | — | — | Not yet built |

---

## 8. Admin Panel

All admin pages share the same inline sidebar pattern (no shared layout component). The sidebar contains:
- Veridian wordmark linking to `/`
- Nav links: Dashboard → `/admin/dashboard`, Products → `/admin`, Orders → `/admin/orders`, Settings → `/admin/settings`
- Active state: `bg-veridian text-veridian-foreground`

### Admin Dashboard (`/admin/dashboard`)

- **Stats cards:** Total Sales (TTD 319,700), Active Orders (47), Total Products (124), Store Visits (12,847)
- **Sales chart:** Recharts `AreaChart` with veridian stroke and gradient fill, Jan–Aug monthly data
- **Best sellers:** Top 5 products with thumbnail, units sold, and stock status badge
- **Media library:** Searchable image grid with hover overlay showing filename + dimensions + delete button
- Currency formatted via `Intl.NumberFormat('en-TT', { currency: 'TTD' })`

### Admin Products (`/admin`)

- Product table with image, name, category, TTD price, Active/Draft badge
- Search filters the table client-side; pagination shows 5 items per page
- Delete via `AlertDialog` confirmation; edit button is a placeholder (no route yet)
- Summary cards below table: Total Products / Active / Draft counts

### Add New Product (`/admin/products/new`)

- Two-column layout: left (Basic Info + Pricing & Inventory) / right (Media + Visibility & Status)
- Drag-and-drop image upload with `URL.createObjectURL` previews and cleanup on remove
- Status toggle (Draft / Published) and Featured toggle both use veridian `Switch`
- On submit: simulates API call with 1.5s delay, then redirects to `/admin`

---

## 9. Checkout Flow

Implemented in `components/checkout/` and rendered from `app/checkout/page.tsx`.

```
Information Step → Shipping Step → Payment Step
     ↓                  ↓               ↓
  Contact +         Shipping         Card details
  address           method           + place order
```

Components: `checkout-flow.tsx` (orchestrator), `checkout-stepper.tsx` (step indicator), `information-step.tsx`, `shipping-step.tsx`, `payment-step.tsx`, `order-summary.tsx`.

**Note:** The checkout flow is UI-only. There is no payment processor or order API connected.

---

## 10. Component Checklist — Verification Order

### Phase 1: Foundation

- [ ] Clone & install: `git clone <repo> && pnpm install`
- [ ] Verify `postcss.config.mjs` has `@tailwindcss/postcss`
- [ ] Confirm `app/globals.css` starts with `@import 'tailwindcss'`
- [ ] Run `pnpm dev` and confirm no build errors

### Phase 2: Core Layout

- [ ] Header renders with announcement bar, nav links, search, cart badge
- [ ] Cart badge shows count from `CartContext`
- [ ] Mobile Sheet drawer opens with nav links
- [ ] `StoreFooter` renders 4 columns, newsletter input, legal bar

### Phase 3: Homepage

- [ ] Hero split-screen renders with stats strip
- [ ] Featured Products grid shows product cards
- [ ] CTA buttons link to `/collections`

### Phase 4: PLP (`/collections`)

- [ ] 12 products render in responsive grid
- [ ] Desktop sidebar filters: category checkboxes, price slider, sort select
- [ ] Active filter chips appear below mobile filter bar
- [ ] Mobile Sheet filter opens, applies, closes with "View X items" button
- [ ] Empty state renders when no products match

### Phase 5: PDP (`/products/minimalist-linen-shirt`)

- [ ] Gallery main image + 4 thumbnails, click to switch
- [ ] Buy box: size selector, colour swatch selector
- [ ] Add to bag triggers cart drawer, increments header badge
- [ ] Accordion sections expand (Details, Shipping, Returns)
- [ ] Breadcrumb links back to Collections

### Phase 6: Cart Drawer + Cart Page

- [ ] CartDrawer opens from header icon and add-to-cart action
- [ ] Line items show image, name, variant, quantity controls, remove
- [ ] Subtotal calculates correctly; empty state message shows when empty
- [ ] `/cart` page reflects same items

### Phase 7: Checkout (`/checkout`)

- [ ] Three-step stepper renders
- [ ] Each step form renders with correct fields
- [ ] Order summary sidebar shows cart items and subtotal

### Phase 8: Admin

- [ ] `/admin` product table renders, search works, pagination works
- [ ] Delete dialog fires and removes row
- [ ] `/admin/dashboard` stats cards, chart, best sellers, media grid all render
- [ ] `/admin/products/new` form renders, image upload previews work, submit redirects

---

## 11. Known Gaps & Next Steps

| Gap | Priority |
|-----|----------|
| PDP static route → migrate to `/products/[slug]/page.tsx` | High |
| Shared admin sidebar component (currently duplicated in 3 pages) | Medium |
| Real product data source (database or headless CMS) | High |
| Payment processor integration (Stripe) | High |
| Checkout form connects to order API | High |
| Admin product edit page (`/admin/products/[id]`) | Medium |
| Admin orders page (`/admin/orders`) | Medium |
| Cart persistence (currently resets on page reload) | Medium |
| Remove demo seed items from `CartProvider` initial state | Low |
| 404 and error boundary pages | Medium |

---

## 12. Quick Commands

```bash
# Development
pnpm dev              # Start dev server (Turbopack)
pnpm build            # Production build
pnpm start            # Run production server
pnpm lint             # ESLint check
pnpm tsc --noEmit     # Type-check without emitting

# Add a shadcn component
npx shadcn@latest add [component-name]
```

---

## 13. Environment Variables

Create `.env.local` for integrations:

```env
# Future: Payment processing
STRIPE_SECRET_KEY=
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=

# Future: Database / CMS
DATABASE_URL=

# Vercel Analytics is auto-configured — no env var needed
```

---

## 14. Resources

- [Next.js 16 Docs](https://nextjs.org/docs)
- [Tailwind CSS v4 Docs](https://tailwindcss.com/docs)
- [shadcn/ui Components](https://ui.shadcn.com)
- [Radix UI Primitives](https://www.radix-ui.com/primitives)
- [Lucide Icons](https://lucide.dev/icons)
- [Recharts](https://recharts.org)
- [OKLCH Color Picker](https://oklch.com)
