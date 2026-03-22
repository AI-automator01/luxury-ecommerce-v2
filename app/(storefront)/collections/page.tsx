'use client'

import { useState, useMemo } from 'react'
import { SlidersHorizontal, X } from 'lucide-react'
import { Header } from '@/components/header'
import { StoreFooter } from '@/components/store-footer'
import { PlpFilters, type Filters } from '@/components/plp-filters'
import { PlpProductCard, type Product } from '@/components/plp-product-card'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'

const DEFAULT_FILTERS: Filters = {
  categories: [],
  priceRange: [0, 500],
  sortBy: 'featured',
}

const ALL_PRODUCTS: Product[] = [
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
    created_at: new Date().toISOString() // Dynamic current date for "New" status
  },
  {
    id: '2',
    name: 'Architectural Ceramic Vase',
    category: 'Ceramics',
    price: 89,
    material: 'Stoneware, Matte Glaze',
    colors: 2,
    image: '/images/product-06.jpg',
    slug: 'architectural-ceramic-vase',
    isNew: true,
    created_at: new Date().toISOString()
  },
  {
    id: '3',
    name: 'Percale Pillow Cover Set',
    category: 'Textiles',
    price: 68,
    material: 'Cotton Percale, 200TC',
    colors: 4,
    image: '/images/product-07.jpg',
    slug: 'percale-pillow-cover-set',
    created_at: '2024-01-01T00:00:00Z' // Older date to avoid automatic badge
  },
  {
    id: '4',
    name: 'Solid Oak Picture Frame',
    category: 'Homeware',
    price: 55,
    material: 'FSC-Certified Oak',
    colors: 1,
    image: '/images/product-08.jpg',
    slug: 'solid-oak-picture-frame',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '5',
    name: 'Merino Wool Blazer',
    category: 'Apparel',
    price: 345,
    material: '100% Merino Wool',
    colors: 2,
    image: '/images/product-09.jpg',
    slug: 'merino-wool-blazer',
    isNew: true,
    created_at: new Date().toISOString()
  },
  {
    id: '6',
    name: 'Woven Rattan Storage Basket',
    category: 'Homeware',
    price: 72,
    material: 'Natural Rattan, Linen Lid',
    colors: 1,
    image: '/images/product-10.jpg',
    slug: 'woven-rattan-storage-basket',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '7',
    name: 'Brushed Silver Card Holder',
    category: 'Accessories',
    price: 48,
    material: 'Sterling Silver',
    colors: 1,
    image: '/images/product-11.jpg',
    slug: 'brushed-silver-card-holder',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '8',
    name: 'Linen-Bound Hardback Notebook',
    category: 'Stationery',
    price: 34,
    material: 'Linen Cover, Acid-Free Paper',
    colors: 3,
    image: '/images/product-12.jpg',
    slug: 'linen-bound-hardback-notebook',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '9',
    name: 'Ceramic Sand Bowl',
    category: 'Ceramics',
    price: 62,
    material: 'Hand-Thrown Stoneware',
    colors: 2,
    image: '/images/product-01.jpg',
    slug: 'ceramic-sand-bowl',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '10',
    name: 'Natural Linen Throw',
    category: 'Textiles',
    price: 118,
    material: 'Portuguese Linen',
    colors: 4,
    image: '/images/product-02.jpg',
    slug: 'natural-linen-throw',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '11',
    name: 'Walnut Serving Board',
    category: 'Homeware',
    price: 95,
    material: 'Solid American Walnut',
    colors: 1,
    image: '/images/product-03.jpg',
    slug: 'walnut-serving-board',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '12',
    name: 'Grey Glaze Stoneware Mug',
    category: 'Ceramics',
    price: 38,
    material: 'Hand-Thrown Stoneware',
    colors: 3,
    image: '/images/product-04.jpg',
    slug: 'grey-glaze-stoneware-mug',
    created_at: '2024-01-01T00:00:00Z'
  },
]

function countActiveFilters(f: Filters) {
  let n = 0
  if (f.categories.length > 0) n++
  if (f.priceRange[0] > 0 || f.priceRange[1] < 500) n++
  if (f.sortBy !== 'featured') n++
  return n
}

function applyFilters(products: Product[], f: Filters): Product[] {
  let r = [...products]
  if (f.categories.length > 0) r = r.filter((p) => f.categories.includes(p.category.toLowerCase()))
  r = r.filter((p) => p.price >= f.priceRange[0] && p.price <= f.priceRange[1])
  if (f.sortBy === 'price-asc') r.sort((a, b) => a.price - b.price)
  else if (f.sortBy === 'price-desc') r.sort((a, b) => b.price - a.price)
  else if (f.sortBy === 'newest') r.sort((a) => (a.isNew ? -1 : 1))
  else if (f.sortBy === 'name-asc') r.sort((a, b) => a.name.localeCompare(b.name))
  return r
}

export default function CollectionsPage() {
  const [filters, setFilters] = useState<Filters>(DEFAULT_FILTERS)
  const [mobileOpen, setMobileOpen] = useState(false)
  const activeCount = countActiveFilters(filters)
  const products = useMemo(() => applyFilters(ALL_PRODUCTS, filters), [filters])

  function handleClear() { setFilters(DEFAULT_FILTERS) }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        <div className="border-b border-border bg-background">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-10">
            <p className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground mb-2">All Products</p>
            <h1 className="font-serif text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">Collections</h1>
            <p className="mt-2 font-sans text-sm text-muted-foreground">{products.length} items</p>
          </div>
        </div>

        <div className="mx-auto max-w-7xl px-5 md:px-8 py-10">
          <div className="flex gap-10">
            {/* Sidebar desktop */}
            <div className="hidden lg:block w-56 shrink-0">
              <div className="sticky top-24">
                <PlpFilters filters={filters} onChange={setFilters} onClear={handleClear} activeCount={activeCount} />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              {/* Mobile filter bar */}
              <div className="flex items-center justify-between mb-6 lg:hidden">
                <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
                  <SheetTrigger asChild>
                    <Button variant="outline" className="h-9 rounded-none border-border gap-2 font-sans text-xs tracking-[0.1em] uppercase">
                      <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Filters
                      {activeCount > 0 && (
                        <span className="ml-0.5 inline-flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[0.6rem] text-background">{activeCount}</span>
                      )}
                    </Button>
                  </SheetTrigger>
                  <SheetContent side="left" className="w-80 rounded-none p-6 overflow-y-auto">
                    <SheetHeader className="mb-6">
                      <SheetTitle className="font-sans text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground text-left">Refine Results</SheetTitle>
                    </SheetHeader>
                    <PlpFilters filters={filters} onChange={setFilters} onClear={handleClear} activeCount={activeCount} />
                    <div className="mt-8">
                      <Button className="w-full rounded-none bg-foreground text-background font-sans text-xs tracking-[0.1em] uppercase hover:bg-foreground/90" onClick={() => setMobileOpen(false)}>
                        View {products.length} items
                      </Button>
                    </div>
                  </SheetContent>
                </Sheet>
                <p className="font-sans text-xs text-muted-foreground">{products.length} items</p>
              </div>

              {/* Active filter chips */}
              {filters.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {filters.categories.map((cat) => (
                    <button key={cat} onClick={() => setFilters((prev) => ({ ...prev, categories: prev.categories.filter((c) => c !== cat) }))}
                      className="inline-flex items-center gap-1.5 border border-border px-3 py-1 font-sans text-[0.65rem] tracking-[0.1em] uppercase text-muted-foreground hover:border-foreground hover:text-foreground transition-colors">
                      {cat}<X className="h-2.5 w-2.5" strokeWidth={2} />
                    </button>
                  ))}
                </div>
              )}

              {products.length > 0 ? (
                <div className="grid grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4">
                  {products.map((product) => <PlpProductCard key={product.id} product={product} />)}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center py-24 text-center">
                  <p className="font-serif text-xl text-foreground">No items match your filters.</p>
                  <p className="mt-2 font-sans text-sm text-muted-foreground">Try adjusting or clearing your selection.</p>
                  <button onClick={handleClear} className="mt-6 font-sans text-xs tracking-[0.12em] uppercase underline underline-offset-4 text-muted-foreground hover:text-foreground transition-colors">Clear filters</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <StoreFooter />
    </div>
  )
}
