/** @jsxImportSource react */
'use client'

import { useEffect, useState, useCallback, useRef } from 'react'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'
import Link from 'next/link'
import { Loader2, Plus, SlidersHorizontal, X, Check } from 'lucide-react'
import * as SliderPrimitive from '@radix-ui/react-slider'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/cart-context'

/* -------------------------------------------------------------------------- */
/* Types                                    */
/* -------------------------------------------------------------------------- */

interface Product {
  id: string
  product_name: string
  category: string
  price: number
  main_image_url: string | null
  description: string | null
  is_draft: boolean
  created_at: string // Added to support "NEW" status
}

const PRICE_MIN = 0
const PRICE_MAX = 5000

/* -------------------------------------------------------------------------- */
/* Skeleton Card                                */
/* -------------------------------------------------------------------------- */

function SkeletonCard() {
  return (
    <div className="animate-pulse">
      <div className="aspect-[3/4] w-full bg-muted" />
      <div className="mt-4 h-3 w-20 bg-muted" />
      <div className="mt-2 h-4 w-3/4 bg-muted" />
      <div className="mt-2 h-3 w-1/4 bg-muted" />
      <div className="mt-3 h-9 w-full bg-muted" />
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Product Card                                */
/* -------------------------------------------------------------------------- */

function ProductCard({ product }: { product: Product }) {
  const { addItem } = useCart()
  const [adding, setAdding] = useState(false)
  const [added, setAdded] = useState(false)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Logic: Consider product "NEW" if created within the last 14 days
  const isNew = () => {
    const createdDate = new Date(product.created_at).getTime()
    const now = new Date().getTime()
    const fourteenDaysInMs = 14 * 24 * 60 * 60 * 1000
    return (now - createdDate) < fourteenDaysInMs
  }

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (adding || added) return
    setAdding(true)
    setTimeout(() => {
      addItem({
        id: product.id,
        slug: product.id,
        name: product.product_name,
        variant: product.category,
        price: product.price,
        image: product.main_image_url ?? '',
        imageAlt: product.product_name,
      })
      setAdding(false)
      setAdded(true)
      timerRef.current = setTimeout(() => setAdded(false), 2200)
    }, 600)
  }

  useEffect(() => () => { if (timerRef.current) clearTimeout(timerRef.current) }, [])

  return (
    <article className="group relative flex flex-col">
      {/* Image block */}
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {product.main_image_url ? (
            <Image
              src={product.main_image_url}
              alt={product.product_name}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-muted">
              <span className="font-serif text-xs italic text-muted-foreground">No image</span>
            </div>
          )}

          {/* DYNAMIC NEW badge */}
          {isNew() && (
            <span className="absolute left-0 top-3 bg-foreground px-2.5 py-0.5 font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-background z-10">
              NEW
            </span>
          )}
        </div>
      </Link>

      {/* Quick Add button */}
      <button
        onClick={handleQuickAdd}
        aria-label={`Quick add ${product.product_name} to cart`}
        className={cn(
          'flex w-full items-center justify-center gap-2',
          'py-2.5 font-sans text-xs font-bold tracking-[0.14em] uppercase',
          'transition-colors duration-200',
          added
            ? 'bg-foreground text-background'
            : 'bg-[#006400] text-white hover:bg-[#004d00]'
        )}
      >
        {adding ? (
          <Loader2 className="h-3.5 w-3.5 animate-spin" />
        ) : added ? (
          <>
            <Check className="h-3.5 w-3.5" />
            Added
          </>
        ) : (
          <>
            <Plus className="h-3.5 w-3.5" strokeWidth={2.5} />
            Quick Add
          </>
        )}
      </button>

      {/* Text info */}
      <div className="mt-4 flex-1">
        <p className="font-sans text-[10px] font-semibold tracking-[0.16em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="mt-1.5 font-serif text-base font-medium leading-snug text-foreground transition-colors duration-150 hover:text-veridian text-pretty">
            {product.product_name}
          </h3>
        </Link>
        <p className="mt-1.5 font-mono text-sm text-foreground">
          TTD ${Number(product.price).toLocaleString()}
        </p>
      </div>
    </article>
  )
}

/* -------------------------------------------------------------------------- */
/* Price Range Slider                             */
/* -------------------------------------------------------------------------- */

function PriceSlider({
  value,
  onChange,
}: {
  value: [number, number]
  onChange: (val: [number, number]) => void
}) {
  return (
    <div className="select-none">
      <SliderPrimitive.Root
        min={PRICE_MIN}
        max={PRICE_MAX}
        step={50}
        value={value}
        onValueChange={(v) => onChange(v as [number, number])}
        className="relative flex w-full touch-none items-center"
      >
        <SliderPrimitive.Track className="relative h-px w-full grow bg-border">
          <SliderPrimitive.Range className="absolute h-full bg-foreground" />
        </SliderPrimitive.Track>
        {value.map((_, i) => (
          <SliderPrimitive.Thumb
            key={i}
            className="block h-3 w-3 rounded-full border border-foreground bg-background shadow-sm outline-none ring-offset-background transition-colors focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 cursor-grab active:cursor-grabbing"
            aria-label={i === 0 ? 'Minimum price' : 'Maximum price'}
          />
        ))}
      </SliderPrimitive.Root>
      <div className="mt-2.5 flex items-center justify-between font-sans text-[11px] text-muted-foreground">
        <span>${value[0].toLocaleString()}</span>
        <span>${value[1].toLocaleString()}</span>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/* Main Page                                 */
/* -------------------------------------------------------------------------- */

export default function ShopPage() {
  const [products, setProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([])
  const [activeCategories, setActiveCategories] = useState<Set<string>>(new Set())
  const [priceRange, setPriceRange] = useState<[number, number]>([PRICE_MIN, PRICE_MAX])
  const [loading, setLoading] = useState(true)
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false)

  /* Fetch category list once */
  useEffect(() => {
    async function fetchCategories() {
      const { data } = await supabase
        .from('products')
        .select('category')
        .eq('is_draft', false)
      if (data) {
        const unique = Array.from(
          new Set(data.map((r: any) => r.category).filter(Boolean))
        ) as string[]
        setCategories(unique.sort())
      }
    }
    fetchCategories()
  }, [])

  /* Fetch products on filter change */
  const fetchProducts = useCallback(async (
    cats: Set<string>,
    price: [number, number]
  ) => {
    setLoading(true)
    let query = supabase
      .from('products')
      // Added 'created_at' to the selection below
      .select('id, product_name, category, price, main_image_url, description, is_draft, created_at')
      .eq('is_draft', false)
      .gte('price', price[0])
      .lte('price', price[1])
      .order('created_at', { ascending: false }) // Show newest items first

    if (cats.size === 1) {
      query = query.eq('category', Array.from(cats)[0])
    } else if (cats.size > 1) {
      query = query.in('category', Array.from(cats))
    }

    const { data, error } = await query
    if (!error) setProducts(data || [])
    setLoading(false)
  }, [])

  useEffect(() => {
    fetchProducts(activeCategories, priceRange)
  }, [activeCategories, priceRange, fetchProducts])

  const toggleCategory = (cat: string) => {
    setActiveCategories((prev) => {
      const next = new Set(prev)
      if (next.has(cat)) next.delete(cat)
      else next.add(cat)
      return next
    })
  }

  const clearFilters = () => {
    setActiveCategories(new Set())
    setPriceRange([PRICE_MIN, PRICE_MAX])
  }

  const hasActiveFilters = activeCategories.size > 0 ||
    priceRange[0] !== PRICE_MIN || priceRange[1] !== PRICE_MAX

  /* ---------- Sidebar content (shared desktop + mobile) ---------- */
  const SidebarContent = () => (
    <div className="space-y-8">
      {/* Categories */}
      <div>
        <p className="mb-4 font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-foreground">
          Category
        </p>
        <ul className="space-y-0">
          {categories.map((cat) => {
            const checked = activeCategories.has(cat)
            return (
              <li key={cat}>
                <label className="flex cursor-pointer items-center gap-3 py-2 group">
                  <span
                    className={cn(
                      'flex h-3.5 w-3.5 shrink-0 items-center justify-center border transition-colors duration-150',
                      checked
                        ? 'border-foreground bg-foreground'
                        : 'border-muted-foreground/50 bg-transparent group-hover:border-foreground'
                    )}
                    aria-hidden="true"
                  >
                    {checked && (
                      <Check className="h-2.5 w-2.5 text-background" strokeWidth={3} />
                    )}
                  </span>
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={checked}
                    onChange={() => toggleCategory(cat)}
                    aria-label={cat}
                  />
                  <span
                    className={cn(
                      'font-sans text-sm transition-colors duration-150',
                      checked ? 'font-medium text-foreground' : 'text-muted-foreground group-hover:text-foreground'
                    )}
                  >
                    {cat}
                  </span>
                </label>
              </li>
            )
          })}
        </ul>
      </div>

      {/* Price Range */}
      <div>
        <p className="mb-5 font-sans text-[10px] font-bold tracking-[0.18em] uppercase text-foreground">
          Price Range
        </p>
        <PriceSlider value={priceRange} onChange={setPriceRange} />
      </div>

      {/* Clear filters */}
      {hasActiveFilters && (
        <button
          onClick={clearFilters}
          className="font-sans text-xs tracking-widest uppercase text-muted-foreground underline underline-offset-4 transition-colors hover:text-foreground"
        >
          Clear all
        </button>
      )}
    </div>
  )

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border">
        <div className="mx-auto max-w-screen-xl px-5 py-16 md:px-10">
          <p className="font-sans text-xs font-semibold tracking-[0.18em] uppercase text-veridian">
            Veridian
          </p>
          <h1 className="mt-3 font-serif text-5xl font-medium tracking-tight text-foreground md:text-6xl text-balance">
            Shop All
          </h1>
          <p className="mt-4 max-w-lg font-sans text-sm leading-relaxed text-muted-foreground">
            Curated pieces for the modern Caribbean home. Crafted with intention, sourced with care.
          </p>
        </div>
      </header>

      <div className="mx-auto max-w-screen-xl px-5 py-10 md:px-10">
        <div className="mb-8 flex items-center justify-between border-b border-border pb-6">
          <span className="font-sans text-xs text-muted-foreground">
            {loading ? 'Loading...' : `${products.length} ${products.length === 1 ? 'product' : 'products'}`}
          </span>
          <div className="flex items-center gap-3">
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="flex items-center gap-1.5 font-sans text-xs tracking-widest uppercase text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-3 w-3" />
                Clear
              </button>
            )}
            <Button
              variant="outline"
              size="sm"
              className="flex items-center gap-2 rounded-none border-border font-sans text-xs tracking-widest uppercase lg:hidden"
              onClick={() => setMobileFilterOpen((o) => !o)}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Filter
            </Button>
          </div>
        </div>

        {mobileFilterOpen && (
          <div className="mb-8 border border-border bg-background p-6 lg:hidden">
            <SidebarContent />
          </div>
        )}

        <div className="flex gap-16">
          <aside className="hidden w-48 shrink-0 lg:block">
            <div className="sticky top-24">
              <SidebarContent />
            </div>
          </aside>

          <main className="min-w-0 flex-1" aria-live="polite" aria-busy={loading}>
            {loading ? (
              <div className="grid grid-cols-2 gap-x-6 gap-y-12 sm:grid-cols-3 xl:grid-cols-4">
                {Array.from({ length: 8 }).map((_, i) => (
                  <SkeletonCard key={i} />
                ))}
              </div>
            ) : products.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-32 text-center">
                <p className="font-serif text-2xl font-medium text-foreground">
                  No products found
                </p>
                <p className="mt-2 font-sans text-sm text-muted-foreground">
                  Try adjusting your filters.
                </p>
                <button
                  onClick={clearFilters}
                  className="mt-6 border border-border px-6 py-2.5 font-sans text-xs tracking-widest uppercase transition-colors hover:bg-foreground hover:text-background"
                >
                  Clear Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 xl:grid-cols-4">
                {products.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}