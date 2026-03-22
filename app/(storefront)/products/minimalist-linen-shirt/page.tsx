import { Header } from '@/components/header'
import { StoreFooter } from '@/components/store-footer'
import { PdpGallery } from '@/components/pdp-gallery'
import { PdpBuyBox } from '@/components/pdp-buy-box'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

const IMAGES = [
  { src: '/images/pdp-01.jpg', alt: 'Minimalist Linen Shirt — front view, folded on white background' },
  { src: '/images/pdp-02.jpg', alt: 'Minimalist Linen Shirt — collar and button detail' },
  { src: '/images/pdp-03.jpg', alt: 'Minimalist Linen Shirt — back view, fabric texture' },
  { src: '/images/pdp-04.jpg', alt: 'Minimalist Linen Shirt — flat-lay still life' },
]

export const metadata = {
  title: 'Minimalist Linen Shirt — Veridian',
  description: '100% Organic Belgian Linen. Reinforced seams. Made in Trinidad.',
}

export default function ProductDetailPage() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">

        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="border-b border-border">
          <div className="mx-auto max-w-7xl px-5 md:px-8 py-3.5">
            <ol className="flex items-center gap-1.5 font-sans text-xs text-muted-foreground">
              <li><Link href="/" className="hover:text-foreground transition-colors">Home</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" strokeWidth={1.5} /></li>
              <li><Link href="/collections" className="hover:text-foreground transition-colors">Collections</Link></li>
              <li aria-hidden="true"><ChevronRight className="h-3 w-3" strokeWidth={1.5} /></li>
              <li aria-current="page" className="text-foreground truncate max-w-[160px]">Minimalist Linen Shirt</li>
            </ol>
          </div>
        </nav>

        {/* Main layout */}
        <div className="mx-auto max-w-7xl px-5 md:px-8 py-10 lg:py-14">
          <div className="flex flex-col gap-10 lg:grid lg:grid-cols-[1fr_440px] lg:gap-16 xl:grid-cols-[1fr_480px]">
            <div>
              <PdpGallery images={IMAGES} />
            </div>
            <div className="lg:sticky lg:top-24 lg:self-start">
              <div className="lg:rounded-sm lg:border lg:border-border/60 lg:bg-background/80 lg:backdrop-blur-md lg:px-8 lg:py-8">
                <PdpBuyBox name="Minimalist Linen Shirt" price={145} sku="VRD-LS-001" />
              </div>
            </div>
          </div>
        </div>

      </main>
      <StoreFooter />
    </div>
  )
}
