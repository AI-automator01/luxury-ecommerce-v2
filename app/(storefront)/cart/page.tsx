'use client'

import Image from 'next/image'
import Link from 'next/link'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { Header } from '@/components/header'
import { StoreFooter } from '@/components/store-footer'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'

export default function CartPage() {
  const { items, subtotal, updateQty, removeItem } = useCart()

  const formatPrice = (price: number) => `$${price.toFixed(2)}`

  if (items.length === 0) {
    return (
      <>
        <Header />
        <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-center py-20">
            <h1 className="font-serif text-3xl text-foreground">Your Cart</h1>
            <p className="mt-4 text-muted-foreground">Your cart is currently empty.</p>
            <Button asChild className="mt-8 bg-veridian text-veridian-foreground hover:bg-veridian/90">
              <Link href="/collections">Continue Shopping</Link>
            </Button>
          </div>
        </main>
        <StoreFooter />
      </>
    )
  }

  return (
    <>
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="font-serif text-3xl text-foreground">Your Cart</h1>
        <p className="mt-2 text-muted-foreground">
          {items.length} {items.length === 1 ? 'item' : 'items'}
        </p>

        <div className="mt-12 grid gap-12 lg:grid-cols-[1fr_380px]">
          {/* Cart Items */}
          <div>
            <div className="hidden border-b border-border pb-4 sm:grid sm:grid-cols-[1fr_120px_120px_40px] sm:gap-4">
              <span className="text-xs uppercase tracking-wide text-muted-foreground">Product</span>
              <span className="text-center text-xs uppercase tracking-wide text-muted-foreground">Quantity</span>
              <span className="text-right text-xs uppercase tracking-wide text-muted-foreground">Total</span>
              <span className="sr-only">Remove</span>
            </div>

            <ul className="divide-y divide-border">
              {items.map(item => (
                <li key={item.id} className="py-6 sm:grid sm:grid-cols-[1fr_120px_120px_40px] sm:items-center sm:gap-4">
                  {/* Product */}
                  <div className="flex gap-4">
                    <div className="relative size-20 shrink-0 overflow-hidden rounded border border-border bg-muted sm:size-24">
                      <Image
                        src={item.image}
                        alt={item.imageAlt}
                        fill
                        sizes="(max-width: 640px) 80px, 96px"
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col justify-center">
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-medium text-foreground hover:underline"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-sm text-muted-foreground">{item.variant}</p>
                      <p className="mt-1 text-sm text-foreground sm:hidden">
                        {formatPrice(item.price)}
                      </p>
                    </div>
                  </div>

                  {/* Quantity */}
                  <div className="mt-4 flex items-center justify-start sm:mt-0 sm:justify-center">
                    <div className="inline-flex items-center rounded border border-border">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="size-3" />
                      </button>
                      <span className="w-8 text-center text-sm text-foreground">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="flex size-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
                        aria-label="Increase quantity"
                      >
                        <Plus className="size-3" />
                      </button>
                    </div>
                  </div>

                  {/* Total */}
                  <p className="hidden text-right text-foreground sm:block">
                    {formatPrice(item.price * item.quantity)}
                  </p>

                  {/* Remove */}
                  <div className="mt-4 sm:mt-0">
                    <button
                      type="button"
                      onClick={() => removeItem(item.id)}
                      className="text-muted-foreground transition-colors hover:text-destructive"
                      aria-label={`Remove ${item.name} from cart`}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-8 lg:self-start">
            <div className="rounded border border-border/50 bg-background/60 p-6 backdrop-blur-md">
              <h2 className="font-serif text-lg text-foreground">Order Summary</h2>

              <dl className="mt-6 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Subtotal</dt>
                  <dd className="text-foreground">{formatPrice(subtotal)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-muted-foreground">Shipping</dt>
                  <dd className="text-muted-foreground">Calculated at checkout</dd>
                </div>
              </dl>

              <Separator className="my-6" />

              <div className="flex items-center justify-between">
                <span className="font-serif text-base text-foreground">Estimated Total</span>
                <span className="font-serif text-xl text-foreground">{formatPrice(subtotal)}</span>
              </div>

              <Button
                asChild
                size="lg"
                className="mt-6 w-full bg-veridian text-veridian-foreground hover:bg-veridian/90"
              >
                <Link href="/checkout">Proceed to Checkout</Link>
              </Button>

              <p className="mt-4 text-center text-xs text-muted-foreground">
                Secure checkout. Free shipping on orders over $200.
              </p>
            </div>
          </div>
        </div>
      </main>
      <StoreFooter />
    </>
  )
}
