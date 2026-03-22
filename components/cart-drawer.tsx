'use client'

import Image from 'next/image'
import Link from 'next/link'
import { X, Minus, Plus, ShoppingBag, ArrowRight } from 'lucide-react'
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetClose,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import { useCart } from '@/context/cart-context'
import { cn } from '@/lib/utils'

// ─── Quantity stepper ─────────────────────────────────────────────────────────

function QuantityStepper({ id, quantity }: { id: string; quantity: number }) {
  const { updateQty } = useCart()
  return (
    <div className="flex items-center border border-border/60 h-8">
      <button
        aria-label="Decrease quantity"
        onClick={() => updateQty(id, quantity - 1)}
        className="flex h-full w-8 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Minus className="h-3 w-3" strokeWidth={1.5} />
      </button>
      <span className="flex h-full min-w-[2rem] items-center justify-center border-x border-border/60 font-sans text-xs tabular-nums text-foreground select-none">
        {quantity}
      </span>
      <button
        aria-label="Increase quantity"
        onClick={() => updateQty(id, quantity + 1)}
        className="flex h-full w-8 items-center justify-center text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <Plus className="h-3 w-3" strokeWidth={1.5} />
      </button>
    </div>
  )
}

// ─── Cart item row ─────────────────────────────────────────────────────────────

function CartItemRow({ item }: { item: ReturnType<typeof useCart>['items'][number] }) {
  const { removeItem } = useCart()
  return (
    <li className="flex gap-4 py-5">
      {/* Thumbnail */}
      <div className="relative h-24 w-20 shrink-0 overflow-hidden bg-muted">
        <Image
          src={item.image}
          alt={item.imageAlt}
          fill
          sizes="80px"
          className="object-cover object-center"
        />
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <Link
            href={`/products/${item.slug}`}
            className="font-sans text-sm font-medium leading-snug text-foreground hover:underline underline-offset-2 truncate"
          >
            {item.name}
          </Link>
          <button
            aria-label={`Remove ${item.name} from cart`}
            onClick={() => removeItem(item.id)}
            className="shrink-0 mt-0.5 text-muted-foreground transition-colors hover:text-foreground"
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </button>
        </div>

        <p className="font-sans text-xs text-muted-foreground leading-relaxed">{item.variant}</p>

        <div className="mt-auto flex items-center justify-between pt-2">
          <QuantityStepper id={item.id} quantity={item.quantity} />
          <span className="font-sans text-sm text-foreground tabular-nums">
            ${(item.price * item.quantity).toFixed(2)}
          </span>
        </div>
      </div>
    </li>
  )
}

// ─── Empty state ───────────────────────────────────────────────────────────────

function EmptyCart({ onClose }: { onClose: () => void }) {
  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-5 px-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center border border-border/60 text-muted-foreground">
        <ShoppingBag className="h-6 w-6" strokeWidth={1.2} />
      </div>
      <div>
        <p className="font-serif text-lg font-medium text-foreground">Your cart is empty</p>
        <p className="mt-1.5 font-sans text-sm text-muted-foreground leading-relaxed">
          No items have been added yet.
        </p>
      </div>
      <Button
        asChild
        variant="outline"
        className="h-10 rounded-none border-foreground font-sans text-xs tracking-[0.1em] uppercase gap-2 hover:bg-foreground hover:text-background transition-colors"
        onClick={onClose}
      >
        <Link href="/collections">
          Continue Shopping
          <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
        </Link>
      </Button>
    </div>
  )
}

// ─── Cart Drawer ───────────────────────────────────────────────────────────────

export function CartDrawer() {
  const { items, drawerOpen, totalItems, subtotal, closeDrawer } = useCart()
  const hasItems = items.length > 0

  return (
    <Sheet open={drawerOpen} onOpenChange={(open) => { if (!open) closeDrawer() }}>
      {/*
        z-[60] ensures the Sheet portal renders above the sticky header (z-50).
        The Sheet overlay gets backdrop-blur via the className below.
      */}
      <SheetContent
        side="right"
        className={cn(
          'flex w-full flex-col p-0 sm:max-w-[420px]',
          'z-[60]',
          'bg-background/95 backdrop-blur-xl backdrop-saturate-150',
          'border-l border-border/40'
        )}
        // Override the default overlay to add glassmorphism
        style={{ ['--tw-backdrop-blur' as string]: 'blur(16px)' }}
      >
        {/* ── Header ── */}
        <SheetHeader className="flex flex-row items-center justify-between border-b border-border/40 px-6 py-5 space-y-0">
          <SheetTitle className="font-serif text-xl font-semibold tracking-tight text-foreground">
            Your Cart
            {totalItems > 0 && (
              <span className="ml-2 font-sans text-sm font-normal text-muted-foreground">
                ({totalItems} {totalItems === 1 ? 'item' : 'items'})
              </span>
            )}
          </SheetTitle>
          <SheetClose asChild>
            <button
              aria-label="Close cart"
              className="flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
            >
              <X className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </SheetClose>
        </SheetHeader>

        {/* ── Body ── */}
        {hasItems ? (
          <>
            <ScrollArea className="flex-1 px-6">
              <ul role="list" className="divide-y divide-border/30">
                {items.map((item) => (
                  <CartItemRow key={item.id} item={item} />
                ))}
              </ul>
            </ScrollArea>

            {/* ── Sticky footer ── */}
            <div className="border-t border-border/40 bg-background/80 backdrop-blur-md px-6 py-6 flex flex-col gap-4">
              {/* Subtotal row */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <span className="font-sans text-sm text-muted-foreground">Subtotal</span>
                  <span className="font-sans text-sm font-medium text-foreground tabular-nums">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <Separator className="bg-border/40" />
                <p className="font-sans text-[0.7rem] text-muted-foreground leading-relaxed">
                  Shipping calculated at checkout. Duties and taxes may apply.
                </p>
              </div>

              {/* Checkout CTA */}
              <Button
                className="h-12 w-full rounded-none font-sans text-sm tracking-[0.1em] uppercase gap-2 transition-colors"
                style={{ backgroundColor: '#006341', color: '#ffffff' }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#004d32' }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.backgroundColor = '#006341' }}
                asChild
              >
                <Link href="/checkout">
                  Proceed to Checkout
                  <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
                </Link>
              </Button>

              {/* Continue shopping */}
              <button
                onClick={closeDrawer}
                className="text-center font-sans text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          </>
        ) : (
          <EmptyCart onClose={closeDrawer} />
        )}
      </SheetContent>
    </Sheet>
  )
}
