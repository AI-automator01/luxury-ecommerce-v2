'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import Image from 'next/image'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Loader2 } from 'lucide-react'

export function FeaturedProducts() {
  const [products, setProducts] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchFeatured() {
      setLoading(true)
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('is_draft', false) // Only show live items
        .eq('is_featured', true) // Only show items marked as featured
        .limit(4) // Keep the UI clean with a top row of 4

      if (!error) {
        setProducts(data || [])
      }
      setLoading(false)
    }

    fetchFeatured()
  }, [])

  if (loading) {
    return (
      <div className="flex h-64 items-center justify-center">
        <Loader2 className="size-8 animate-spin text-veridian" />
      </div>
    )
  }

  // If no featured products exist yet, we show a graceful empty state
  if (products.length === 0) return null

  return (
    <section className="bg-background py-24">
      <div className="container px-4">
        <div className="mb-12 flex items-end justify-between">
          <div>
            <h2 className="font-serif text-4xl font-medium tracking-tight text-foreground">
              Featured Collection
            </h2>
            <p className="mt-4 text-muted-foreground">
              Hand-selected pieces for the modern Caribbean estate.
            </p>
          </div>
          <Button asChild variant="outline" className="hidden sm:flex">
            <Link href="/shop">View All</Link>
          </Button>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="group relative block"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg bg-muted">
                {product.main_image_url ? (
                  <Image
                    src={product.main_image_url}
                    alt={product.product_name}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center text-muted-foreground">
                    Veridian Custom
                  </div>
                )}
              </div>
              <div className="mt-6">
                <h3 className="font-serif text-lg font-medium text-foreground transition-colors duration-200 group-hover:text-veridian">
                  {product.product_name}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{product.category}</p>
                <p className="mt-2 font-mono text-sm font-medium">
                  TTD ${Number(product.price).toLocaleString()}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
