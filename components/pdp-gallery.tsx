'use client'

import { useState } from 'react'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface Props {
  images: { src: string; alt: string }[]
}

export function PdpGallery({ images }: Props) {
  const [active, setActive] = useState(0)

  return (
    <>
      {/* ── Desktop: vertical stack ─────────────────────────────────── */}
      <div className="hidden lg:flex gap-4">
        {/* Thumbnail rail */}
        <div className="flex flex-col gap-3 w-16 shrink-0">
          {images.map((img, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              aria-label={`View image ${i + 1}`}
              className={cn(
                'relative aspect-square w-full overflow-hidden border transition-all',
                active === i
                  ? 'border-foreground'
                  : 'border-border hover:border-foreground/50'
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="64px"
                className="object-cover"
              />
            </button>
          ))}
        </div>

        {/* Main image — large */}
        <div className="flex flex-col gap-4 flex-1">
          {images.map((img, i) => (
            <div
              key={i}
              className={cn(
                'relative w-full overflow-hidden bg-muted',
                i === 0 ? 'aspect-[4/5]' : 'aspect-square'
              )}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover"
                priority={i === 0}
              />
            </div>
          ))}
        </div>
      </div>

      {/* ── Mobile: carousel ────────────────────────────────────────── */}
      <div className="lg:hidden">
        <div className="relative aspect-square w-full overflow-hidden bg-muted">
          <Image
            src={images[active].src}
            alt={images[active].alt}
            fill
            sizes="100vw"
            className="object-cover transition-opacity duration-300"
            priority
          />
        </div>

        {/* Pagination dots */}
        <div className="flex justify-center gap-2 mt-4" role="tablist" aria-label="Product images">
          {images.map((_, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={active === i}
              aria-label={`Image ${i + 1}`}
              onClick={() => setActive(i)}
              className={cn(
                'h-1.5 rounded-full transition-all duration-300',
                active === i ? 'w-6 bg-foreground' : 'w-1.5 bg-border hover:bg-muted-foreground'
              )}
            />
          ))}
        </div>
      </div>
    </>
  )
}
