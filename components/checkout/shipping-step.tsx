'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import type { ShippingInfo, ShippingMethod } from './checkout-flow'

interface ShippingStepProps {
  shippingInfo: ShippingInfo
  methods: ShippingMethod[]
  selectedMethod: string
  onSubmit: (methodId: string) => void
  onBack: () => void
}

export function ShippingStep({
  shippingInfo,
  methods,
  selectedMethod,
  onSubmit,
  onBack,
}: ShippingStepProps) {
  const [selected, setSelected] = useState(selectedMethod)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit(selected)
  }

  const formatPrice = (price: number) => {
    return price === 0 ? 'Free' : `$${price.toFixed(2)}`
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Shipping Address Summary */}
      <section className="rounded border border-border bg-muted/30 p-4">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-xs uppercase tracking-wide text-muted-foreground">
              Ship to
            </p>
            <p className="mt-1 text-sm text-foreground">
              {shippingInfo.firstName} {shippingInfo.lastName}
            </p>
            <p className="text-sm text-muted-foreground">
              {shippingInfo.address}
              {shippingInfo.apartment && `, ${shippingInfo.apartment}`}
            </p>
            <p className="text-sm text-muted-foreground">
              {shippingInfo.city}, {shippingInfo.state} {shippingInfo.postalCode}
            </p>
            <p className="text-sm text-muted-foreground">{shippingInfo.country}</p>
          </div>
          <button
            type="button"
            onClick={onBack}
            className="text-xs text-veridian underline underline-offset-2 hover:opacity-80"
          >
            Edit
          </button>
        </div>
      </section>

      {/* Shipping Methods */}
      <section>
        <h2 className="font-serif text-xl text-foreground">Shipping Method</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select your preferred delivery option.
        </p>

        <RadioGroup
          value={selected}
          onValueChange={setSelected}
          className="mt-6 space-y-0"
        >
          {methods.map((method, index) => (
            <div key={method.id}>
              <label
                htmlFor={method.id}
                className={cn(
                  'flex cursor-pointer items-center justify-between px-4 py-4 transition-colors',
                  selected === method.id
                    ? 'bg-veridian/5'
                    : 'hover:bg-muted/50'
                )}
              >
                <div className="flex items-center gap-3">
                  <RadioGroupItem value={method.id} id={method.id} />
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {method.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {method.description} &middot; {method.estimatedDays}
                    </p>
                  </div>
                </div>
                <span
                  className={cn(
                    'text-sm font-medium',
                    method.price === 0 ? 'text-veridian' : 'text-foreground'
                  )}
                >
                  {formatPrice(method.price)}
                </span>
              </label>
              {index < methods.length - 1 && <Separator />}
            </div>
          ))}
        </RadioGroup>
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          className="order-2 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground sm:order-1"
        >
          Return to Information
        </button>
        <Button
          type="submit"
          size="lg"
          className="order-1 w-full bg-veridian text-veridian-foreground hover:bg-veridian/90 sm:order-2 sm:w-auto"
        >
          Continue to Payment
        </Button>
      </div>
    </form>
  )
}
