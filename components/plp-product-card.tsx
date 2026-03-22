'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useState } from 'react'
import { Plus } from 'lucide-react'

// Updated type to include the timestamp from Supabase
export type Product = {
  id: string
  name: string
  category: string
  price: number
  material: string
  colors: number
  image: string
  slug: string
  created_at: string // Ensure this is selected in your Supabase query
  isNew?: boolean
}

interface PlpProductCardProps {
  product: Product
}

export function PlpProductCard({ product }: PlpProductCardProps) {
  const [added, setAdded] = useState(false)

  // CALCULATION: Is the product less than 14 days old?
  const isProductNew = () => {
    const createdDate = new Date(product.created_at).getTime()
    const now = new Date().getTime()
    const fourteenDaysInMs = 14 * 24 * 60 * 60 * 1000
    return (now - createdDate) < fourteenDaysInMs
  }

  // Use the manual 'isNew' override OR the date calculation
  const showNewBadge = product.isNew || isProductNew()

  function handleQuickAdd(e: React.MouseEvent) {
    e.preventDefault()
    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <article className="group relative flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block overflow-hidden bg-secondary aspect-[3/4]"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />

        {/* Dynamic New Badge */}
        {showNewBadge && (
          <span className="absolute top-3 left-3 bg-foreground px-2.5 py-1 font-sans text-[0.6rem] font-bold tracking-[0.14em] uppercase text-background z-10">
            New
          </span>
        )}

        <div className="absolute inset-x-0 bottom-0 translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0">
          <button
            onClick={handleQuickAdd}
            className="flex w-full items-center justify-center gap-2 bg-[#006341] py-3 font-sans text-[0.7rem] tracking-[0.12em] uppercase text-white hover:opacity-90"
          >
            {added ? 'Added' : <><Plus className="h-3 w-3" /> Quick Add</>}
          </button>
        </div>
      </Link>

      <div className="flex flex-col gap-1 pt-3.5">
        <p className="font-sans text-[0.65rem] tracking-[0.12em] uppercase text-muted-foreground">
          {product.category}
        </p>
        <h3 className="font-serif text-base font-medium text-foreground">
          {product.name}
        </h3>
        <p className="font-sans text-xs text-muted-foreground">
          {product.material} · {product.colors} colours
        </p>
        <p className="mt-1 font-sans text-sm font-medium text-foreground">
          TTD ${product.price.toLocaleString()}
        </p>
      </div>
    </article>
  )
}