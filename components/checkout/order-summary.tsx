'use client'

import Image from 'next/image'
import { Separator } from '@/components/ui/separator'
import type { CartItem } from '@/context/cart-context'

interface OrderSummaryProps {
  items: CartItem[]
  subtotal: number
  shippingCost: number
  total: number
}

export function OrderSummary({ items, subtotal, shippingCost, total }: OrderSummaryProps) {
  const formatPrice = (price: number) => `$${price.toFixed(2)}`

  return (
    <div className="lg:sticky lg:top-8">
      <div className="rounded border border-border/50 bg-background/60 p-6 backdrop-blur-md">
        <h2 className="font-serif text-lg text-foreground">Order Summary</h2>

        {/* Cart Items */}
        <ul className="mt-6 space-y-4">
          {items.map(item => (
            <li key={item.id} className="flex gap-4">
              {/* Product Thumbnail */}
              <div className="relative size-16 shrink-0 overflow-hidden rounded border border-border bg-muted">
                <Image
                  src={item.image}
                  alt={item.imageAlt}
                  fill
                  sizes="64px"
                  className="object-cover"
                />
                {/* Quantity Badge */}
                <span className="absolute -right-1.5 -top-1.5 flex size-5 items-center justify-center rounded-full bg-foreground text-[10px] font-medium text-background">
                  {item.quantity}
                </span>
              </div>

              {/* Product Info */}
              <div className="flex flex-1 flex-col justify-center">
                <p className="text-sm font-medium leading-tight text-foreground">
                  {item.name}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">{item.variant}</p>
              </div>

              {/* Price */}
              <div className="flex flex-col justify-center">
                <p className="text-sm text-foreground">
                  {formatPrice(item.price * item.quantity)}
                </p>
              </div>
            </li>
          ))}
        </ul>

        <Separator className="my-6" />

        {/* Totals */}
        <dl className="space-y-3 text-sm">
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Subtotal</dt>
            <dd className="text-foreground">{formatPrice(subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Shipping</dt>
            <dd className="text-foreground">
              {shippingCost === 0 ? (
                <span className="text-veridian">Free</span>
              ) : (
                formatPrice(shippingCost)
              )}
            </dd>
          </div>
          <div className="flex items-center justify-between">
            <dt className="text-muted-foreground">Tax</dt>
            <dd className="text-muted-foreground">Calculated at next step</dd>
          </div>
        </dl>

        <Separator className="my-6" />

        {/* Grand Total */}
        <div className="flex items-center justify-between">
          <span className="font-serif text-base text-foreground">Total</span>
          <span className="font-serif text-xl text-foreground">{formatPrice(total)}</span>
        </div>

        {/* Security Note */}
        <p className="mt-6 text-center text-xs text-muted-foreground">
          Secure checkout powered by Stripe
        </p>
      </div>
    </div>
  )
}
