'use client'

import { useState, useEffect } from 'react'
import { useParams } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import {
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  Heart,
  Share2,
  Loader2,
  ArrowLeft,
  ShieldCheck,
  Truck,
  RefreshCw,
  Check,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { supabase } from '@/lib/supabase'
import { useCart } from '@/context/cart-context'

/* -------------------------------------------------------------------------- */
/*  Types                                                                      */
/* -------------------------------------------------------------------------- */

interface Product {
  id: string
  product_name: string
  category: string
  price: number
  description: string | null
  main_image_url: string | null
  is_draft: boolean
  is_featured: boolean
}

/* -------------------------------------------------------------------------- */
/*  Helpers                                                                    */
/* -------------------------------------------------------------------------- */

function formatTTD(amount: number) {
  return `TTD $${Number(amount).toLocaleString('en-TT', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  })}`
}

/* -------------------------------------------------------------------------- */
/*  Gallery                                                                    */
/* -------------------------------------------------------------------------- */

function ProductGallery({ mainUrl, name }: { mainUrl: string | null; name: string }) {
  const [active, setActive] = useState(0)
  const slots: (string | null)[] = [mainUrl, null, null, null]

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-muted ring-1 ring-border/30">
        {slots[active] ? (
          <Image
            src={slots[active]!}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 55vw"
            className="object-cover transition-opacity duration-300"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-muted">
            <span className="font-serif text-4xl tracking-widest text-muted-foreground/20 uppercase">
              Veridian
            </span>
            <span className="font-sans text-[10px] tracking-[0.3em] text-muted-foreground/20 uppercase">
              {name}
            </span>
          </div>
        )}
        <div className="pointer-events-none absolute inset-0 bg-foreground/[0.015]" />
      </div>

      <div className="flex gap-2 overflow-x-auto pb-1">
        {slots.map((src, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`View image ${i + 1}`}
            className={cn(
              'relative h-[72px] w-[72px] shrink-0 overflow-hidden border-2 transition-all duration-200',
              active === i
                ? 'border-[#006341]'
                : 'border-border/50 opacity-60 hover:border-border hover:opacity-90'
            )}
          >
            {src ? (
              <Image src={src} alt={`${name} thumbnail ${i + 1}`} fill sizes="72px" className="object-cover" />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-muted">
                <span className="font-serif text-[10px] tracking-widest text-muted-foreground/30">{i + 1}</span>
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Quantity stepper                                                            */
/* -------------------------------------------------------------------------- */

function QuantityStepper({ value, onChange }: { value: number; onChange: (n: number) => void }) {
  return (
    <div className="inline-flex items-center border border-border">
      <button
        onClick={() => onChange(Math.max(1, value - 1))}
        aria-label="Decrease quantity"
        className="flex h-11 w-11 items-center justify-center text-foreground/60 transition-colors hover:bg-muted hover:text-foreground"
      >
        <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
      <span className="flex h-11 w-12 items-center justify-center font-mono text-sm font-medium tabular-nums">
        {value}
      </span>
      <button
        onClick={() => onChange(value + 1)}
        aria-label="Increase quantity"
        className="flex h-11 w-11 items-center justify-center text-foreground/60 transition-colors hover:bg-muted hover:text-foreground"
      >
        <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Loading state                                                               */
/* -------------------------------------------------------------------------- */

function LoadingState() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-4">
      <Loader2 className="h-7 w-7 animate-spin" strokeWidth={1.5} style={{ color: '#006341' }} />
      <p className="font-sans text-[11px] tracking-[0.22em] uppercase text-muted-foreground">Loading</p>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  404 state                                                                   */
/* -------------------------------------------------------------------------- */

function NotFoundState() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center gap-6 px-5 text-center">
      <span className="font-serif text-8xl font-semibold tracking-tight text-foreground/[0.08]">404</span>
      <div className="space-y-2">
        <h2 className="font-serif text-2xl font-medium text-foreground">Product not found</h2>
        <p className="max-w-xs font-sans text-sm leading-relaxed text-muted-foreground">
          This item may have been removed or the link is incorrect.
        </p>
      </div>
      <Button asChild variant="outline" className="rounded-none gap-2 font-sans text-xs tracking-[0.14em] uppercase">
        <Link href="/shop">
          <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.5} />
          Back to Collection
        </Link>
      </Button>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*  Page                                                                        */
/* -------------------------------------------------------------------------- */

export default function ProductDetailPage() {
  const params = useParams()
  const id = params?.id as string
  const { addItem } = useCart()

  const [product, setProduct] = useState<Product | null>(null)
  const [loading, setLoading] = useState(true)
  const [notFound, setNotFound] = useState(false)
  const [quantity, setQuantity] = useState(1)
  const [wished, setWished] = useState(false)
  const [added, setAdded] = useState(false)

  useEffect(() => {
    if (!id) return
    async function fetchProduct() {
      setLoading(true)
      setNotFound(false)
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('id', id)
        .single()
      if (error || !data) {
        setNotFound(true)
      } else {
        setProduct(data as Product)
      }
      setLoading(false)
    }
    fetchProduct()
  }, [id])

  function handleAddToCart() {
    if (!product) return
    // Add once per click honouring the quantity stepper
    for (let i = 0; i < quantity; i++) {
      addItem({
        id: product.id,
        slug: product.id,
        name: product.product_name,
        variant: product.category,
        price: product.price,
        image: product.main_image_url ?? '',
        imageAlt: product.product_name,
      })
    }
    setAdded(true)
    setTimeout(() => setAdded(false), 2200)
  }

  if (loading) return <LoadingState />
  if (notFound || !product) return <NotFoundState />

  return (
    <main className="min-h-screen bg-background">
      {/* Breadcrumb */}
      <div className="border-b border-border/50 bg-background/80 backdrop-blur-sm">
        <nav
          aria-label="Breadcrumb"
          className="mx-auto flex max-w-7xl items-center gap-2 px-5 py-3.5 font-sans text-xs tracking-[0.05em] text-muted-foreground md:px-8"
        >
          <Link href="/" className="transition-colors hover:text-foreground">Home</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/40" />
          <Link href="/shop" className="transition-colors hover:text-foreground">{product.category}</Link>
          <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground/40" />
          <span className="truncate text-foreground">{product.product_name}</span>
        </nav>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-20">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[55%_1fr] lg:gap-20">

          {/* Gallery */}
          <ProductGallery mainUrl={product.main_image_url} name={product.product_name} />

          {/* Info */}
          <div className="flex flex-col gap-7 lg:sticky lg:top-28 lg:self-start">

            <Badge
              variant="outline"
              className="w-fit rounded-none font-sans text-[10px] tracking-[0.18em] uppercase text-muted-foreground"
            >
              {product.category}
            </Badge>

            <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-balance text-foreground md:text-4xl">
              {product.product_name}
            </h1>

            <div className="flex items-baseline gap-2">
              <span className="font-mono text-2xl font-medium tracking-tight text-foreground">
                {formatTTD(product.price)}
              </span>
              <span className="font-sans text-xs tracking-wide text-muted-foreground">TTD</span>
            </div>

            <Separator className="bg-border/50" />

            {product.description && (
              <p className="font-sans text-sm leading-relaxed text-muted-foreground">
                {product.description}
              </p>
            )}

            {/* Glassmorphism purchase card */}
            <div className="border border-border/50 bg-background/60 p-6 shadow-sm backdrop-blur-md backdrop-saturate-150">

              {/* Quantity + Subtotal */}
              <div className="mb-5 flex flex-wrap items-end gap-5">
                <div>
                  <p className="mb-2 font-sans text-[10px] tracking-[0.16em] uppercase text-muted-foreground">
                    Quantity
                  </p>
                  <QuantityStepper value={quantity} onChange={setQuantity} />
                </div>
                <div className="pb-1">
                  <p className="font-sans text-xs text-muted-foreground">
                    Subtotal:{' '}
                    <span className="font-medium text-foreground">
                      {formatTTD(product.price * quantity)}
                    </span>
                  </p>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                className={cn(
                  'flex w-full items-center justify-center gap-3 py-3.5 px-6',
                  'font-sans text-xs font-bold tracking-[0.16em] uppercase text-white',
                  'transition-all duration-200 hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2',
                  added && 'opacity-80'
                )}
                style={{ backgroundColor: '#006341', ['--tw-ring-color' as string]: '#006341' }}
              >
                {added ? (
                  <>
                    <Check className="h-4 w-4 shrink-0" strokeWidth={2} />
                    Added to Cart
                  </>
                ) : (
                  <>
                    <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.5} />
                    Add to Cart
                  </>
                )}
              </button>

              {/* Checkout link */}
              <Link
                href="/checkout"
                className="mt-3 flex w-full items-center justify-center py-3 font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground border border-border/60 transition-colors hover:border-foreground hover:text-foreground"
              >
                Proceed to Checkout
              </Link>
            </div>

            {/* Secondary actions */}
            <div className="flex items-center gap-5">
              <button
                onClick={() => setWished((w) => !w)}
                aria-label="Save to wishlist"
                className={cn(
                  'flex items-center gap-2 font-sans text-xs tracking-wide transition-colors',
                  wished ? 'text-foreground' : 'text-muted-foreground hover:text-foreground'
                )}
              >
                <Heart
                  className="h-3.5 w-3.5"
                  strokeWidth={1.5}
                  fill={wished ? 'currentColor' : 'none'}
                />
                {wished ? 'Saved' : 'Save to Wishlist'}
              </button>
              <span className="text-border">|</span>
              <button className="flex items-center gap-2 font-sans text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground">
                <Share2 className="h-3.5 w-3.5" strokeWidth={1.5} />
                Share
              </button>
            </div>

            {/* Trust badges */}
            <div className="mt-1 grid grid-cols-3 gap-3 border-t border-border/40 pt-6">
              {[
                { icon: ShieldCheck, label: 'Secure Checkout' },
                { icon: Truck, label: 'Island-wide Delivery' },
                { icon: RefreshCw, label: 'Easy Returns' },
              ].map(({ icon: Icon, label }) => (
                <div key={label} className="flex flex-col items-center gap-2 text-center">
                  <Icon className="h-5 w-5 text-muted-foreground/50" strokeWidth={1.2} />
                  <span className="font-sans text-[10px] leading-tight tracking-[0.08em] uppercase text-muted-foreground/60">
                    {label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
