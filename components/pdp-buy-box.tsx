'use client'

import { useState } from 'react'
import { ShoppingBag, Check, Minus, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

const SIZES = ['XS', 'S', 'M', 'L', 'XL'] as const
const COLORS = [
  { label: 'Natural', hex: '#E8E0D0' },
  { label: 'Slate', hex: '#8A9BA8' },
  { label: 'Sage', hex: '#7A8C74' },
] as const

const DETAILS = [
  { label: 'Composition', value: '100% Organic Belgian Linen' },
  { label: 'Weight', value: '155 gsm' },
  { label: 'Construction', value: 'Reinforced double-stitched seams' },
  { label: 'Buttons', value: 'Mother-of-pearl, sewn with cross-stitch' },
  { label: 'Fit', value: 'Relaxed straight, chest darts' },
  { label: 'Origin', value: 'Made in Trinidad' },
  { label: 'Care', value: 'Machine wash cold, hang dry' },
  { label: 'Certification', value: 'GOTS Certified Organic' },
]

const SHIPPING = [
  'Standard delivery: 3 – 5 business days',
  'Express delivery: 1 – 2 business days',
  'Free returns within 30 days',
  'Carbon-neutral shipping on all orders',
]

const SIZE_GUIDE = [
  { size: 'XS', chest: '86 – 91 cm', sleeve: '61 cm' },
  { size: 'S', chest: '91 – 96 cm', sleeve: '62 cm' },
  { size: 'M', chest: '96 – 101 cm', sleeve: '63 cm' },
  { size: 'L', chest: '101 – 106 cm', sleeve: '64 cm' },
  { size: 'XL', chest: '106 – 111 cm', sleeve: '65 cm' },
]

interface Props {
  name: string
  price: number
  sku: string
}

export function PdpBuyBox({ name, price, sku }: Props) {
  const [selectedSize, setSelectedSize] = useState<string | null>(null)
  const [selectedColor, setSelectedColor] = useState<string>('Natural')
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)
  const [sizeError, setSizeError] = useState(false)

  function handleAddToCart() {
    if (!selectedSize) {
      setSizeError(true)
      return
    }
    setSizeError(false)
    setAdded(true)
    setTimeout(() => setAdded(false), 2500)
  }

  return (
    <div className="flex flex-col gap-7">
      {/* Title + price */}
      <div className="flex flex-col gap-2">
        <p className="font-sans text-[0.65rem] tracking-[0.18em] uppercase text-muted-foreground">
          Apparel · SKU {sku}
        </p>
        <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl">
          {name}
        </h1>
        <div className="flex items-baseline gap-3 mt-1">
          <span className="font-sans text-2xl font-medium text-foreground">
            ${price.toFixed(2)}
          </span>
          <span className="font-sans text-xs text-muted-foreground">USD · Taxes included</span>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Color selection */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground">
            Color
          </span>
          <span className="font-sans text-xs text-foreground">{selectedColor}</span>
        </div>
        <div className="flex gap-3" role="radiogroup" aria-label="Color selection">
          {COLORS.map(({ label, hex }) => (
            <button
              key={label}
              role="radio"
              aria-checked={selectedColor === label}
              aria-label={label}
              onClick={() => setSelectedColor(label)}
              className={cn(
                'relative h-8 w-8 rounded-full border-2 transition-all',
                selectedColor === label
                  ? 'border-foreground ring-2 ring-foreground ring-offset-2'
                  : 'border-transparent hover:border-muted-foreground'
              )}
              style={{ backgroundColor: hex }}
            >
              {selectedColor === label && (
                <span className="absolute inset-0 flex items-center justify-center">
                  <Check
                    className={cn(
                      'h-3.5 w-3.5 stroke-[2.5]',
                      label === 'Natural' ? 'text-foreground' : 'text-white'
                    )}
                  />
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Size selection */}
      <div className="flex flex-col gap-3">
        <div className="flex items-center justify-between">
          <span className="font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground">
            Size
          </span>
          {sizeError && (
            <span className="font-sans text-xs text-destructive animate-in fade-in slide-in-from-right-2">
              Please select a size
            </span>
          )}
        </div>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Size selection">
          {SIZES.map((size) => (
            <button
              key={size}
              role="radio"
              aria-checked={selectedSize === size}
              aria-label={`Size ${size}`}
              onClick={() => {
                setSelectedSize(size)
                setSizeError(false)
              }}
              className={cn(
                'h-10 w-12 border font-sans text-sm tracking-wide transition-all',
                selectedSize === size
                  ? 'border-foreground bg-foreground text-background'
                  : 'border-border text-foreground hover:border-foreground'
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="flex flex-col gap-3">
        <span className="font-sans text-xs tracking-[0.12em] uppercase text-muted-foreground">
          Quantity
        </span>
        <div className="inline-flex items-center border border-border w-fit">
          <button
            aria-label="Decrease quantity"
            onClick={() => setQty((q) => Math.max(1, q - 1))}
            className="flex h-10 w-10 items-center justify-center text-foreground hover:bg-muted transition-colors"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
          <span
            aria-live="polite"
            aria-label={`Quantity: ${qty}`}
            className="flex h-10 w-12 items-center justify-center border-x border-border font-sans text-sm"
          >
            {qty}
          </span>
          <button
            aria-label="Increase quantity"
            onClick={() => setQty((q) => Math.min(10, q + 1))}
            className="flex h-10 w-10 items-center justify-center text-foreground hover:bg-muted transition-colors"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>
      </div>

      {/* Add to cart */}
      <Button
        onClick={handleAddToCart}
        aria-label="Add to cart"
        className={cn(
          'h-12 w-full rounded-none font-sans text-xs tracking-[0.14em] uppercase gap-3 transition-all duration-300',
          added
            ? 'bg-foreground text-background'
            : 'bg-[#006341] text-white hover:bg-[#004d32]'
        )}
      >
        {added ? (
          <>
            <Check className="h-4 w-4" strokeWidth={2} />
            Added to Cart
          </>
        ) : (
          <>
            <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
            Add to Cart
          </>
        )}
      </Button>

      {/* Divider */}
      <div className="h-px bg-border" />

      {/* Product details accordion */}
      <Accordion type="multiple" defaultValue={['details']} className="w-full">
        <AccordionItem value="details" className="border-border">
          <AccordionTrigger className="font-sans text-xs tracking-[0.12em] uppercase text-foreground hover:no-underline py-4">
            Product Details
          </AccordionTrigger>
          <AccordionContent>
            <dl className="flex flex-col gap-3 pb-2">
              {DETAILS.map(({ label, value }) => (
                <div key={label} className="flex gap-4">
                  <dt className="font-sans text-xs text-muted-foreground w-32 shrink-0">{label}</dt>
                  <dd className="font-sans text-xs text-foreground">{value}</dd>
                </div>
              ))}
            </dl>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="shipping" className="border-border">
          <AccordionTrigger className="font-sans text-xs tracking-[0.12em] uppercase text-foreground hover:no-underline py-4">
            Shipping & Returns
          </AccordionTrigger>
          <AccordionContent>
            <ul className="flex flex-col gap-2 pb-2">
              {SHIPPING.map((line) => (
                <li key={line} className="font-sans text-xs text-foreground flex gap-2">
                  <span className="text-muted-foreground mt-0.5">–</span>
                  {line}
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        <AccordionItem value="size-guide" className="border-border border-b-0">
          <AccordionTrigger className="font-sans text-xs tracking-[0.12em] uppercase text-foreground hover:no-underline py-4">
            Size Guide
          </AccordionTrigger>
          <AccordionContent>
            <div className="overflow-x-auto pb-2">
              <table className="w-full font-sans text-xs">
                <thead>
                  <tr className="border-b border-border">
                    {['Size', 'Chest', 'Sleeve'].map((h) => (
                      <th
                        key={h}
                        className="pb-2 pr-6 text-left font-medium tracking-[0.1em] uppercase text-muted-foreground"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {SIZE_GUIDE.map((row) => (
                    <tr key={row.size} className="border-b border-border/50 last:border-0">
                      <td className="py-2 pr-6 text-foreground font-medium">{row.size}</td>
                      <td className="py-2 pr-6 text-foreground">{row.chest}</td>
                      <td className="py-2 text-foreground">{row.sleeve}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </AccordionContent>
        </AccordionItem>
      </Accordion>
    </div>
  )
}
