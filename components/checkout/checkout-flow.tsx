'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { useCart } from '@/context/cart-context'
import { CheckoutStepper } from './checkout-stepper'
import { InformationStep } from './information-step'
import { ShippingStep } from './shipping-step'
import { PaymentStep } from './payment-step'
import { OrderSummary } from './order-summary'

export type CheckoutStep = 'information' | 'shipping' | 'payment'

export interface ShippingInfo {
  email: string
  firstName: string
  lastName: string
  address: string
  apartment: string
  city: string
  country: string
  state: string
  postalCode: string
  phone: string
}

export interface ShippingMethod {
  id: string
  name: string
  description: string
  price: number
  estimatedDays: string
}

const SHIPPING_METHODS: ShippingMethod[] = [
  {
    id: 'standard',
    name: 'Standard Shipping',
    description: 'Tracked delivery',
    price: 0,
    estimatedDays: '5-7 business days',
  },
  {
    id: 'express',
    name: 'Express Shipping',
    description: 'Priority handling',
    price: 15,
    estimatedDays: '2-3 business days',
  },
  {
    id: 'overnight',
    name: 'Overnight Shipping',
    description: 'Next business day',
    price: 35,
    estimatedDays: '1 business day',
  },
]

export function CheckoutFlow() {
  const { items, subtotal } = useCart()
  const [currentStep, setCurrentStep] = useState<CheckoutStep>('information')
  const [shippingInfo, setShippingInfo] = useState<ShippingInfo>({
    email: '',
    firstName: '',
    lastName: '',
    address: '',
    apartment: '',
    city: '',
    country: 'United States',
    state: '',
    postalCode: '',
    phone: '',
  })
  const [selectedShippingMethod, setSelectedShippingMethod] = useState<string>('standard')

  const shippingCost = SHIPPING_METHODS.find(m => m.id === selectedShippingMethod)?.price || 0
  const total = subtotal + shippingCost

  const handleInformationSubmit = (info: ShippingInfo) => {
    setShippingInfo(info)
    setCurrentStep('shipping')
  }

  const handleShippingSubmit = (methodId: string) => {
    setSelectedShippingMethod(methodId)
    setCurrentStep('payment')
  }

  const handlePaymentSubmit = () => {
    // In a real app, this would process the payment
    alert('Order placed successfully!')
  }

  const goBack = () => {
    if (currentStep === 'shipping') {
      setCurrentStep('information')
    } else if (currentStep === 'payment') {
      setCurrentStep('shipping')
    }
  }

  if (items.length === 0) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-4">
        <h1 className="font-serif text-2xl text-foreground">Your cart is empty</h1>
        <p className="mt-2 text-muted-foreground">Add items to your cart to checkout.</p>
        <Link
          href="/collections"
          className="mt-6 text-sm text-veridian underline underline-offset-4 hover:opacity-80"
        >
          Continue Shopping
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Minimal Header */}
      <header className="mb-8 flex items-center justify-between border-b border-border pb-6">
        <Link
          href="/cart"
          className="inline-flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-4" />
          Return to Cart
        </Link>
        <Link href="/" className="font-serif text-xl tracking-wide text-foreground">
          Veridian
        </Link>
        <div className="w-24" /> {/* Spacer for centering */}
      </header>

      {/* Progress Stepper */}
      <CheckoutStepper currentStep={currentStep} />

      {/* Two-Column Layout */}
      <div className="mt-10 grid gap-12 lg:grid-cols-[1fr_400px]">
        {/* Left Column: Form */}
        <div className="order-2 lg:order-1">
          {currentStep === 'information' && (
            <InformationStep
              initialValues={shippingInfo}
              onSubmit={handleInformationSubmit}
            />
          )}
          {currentStep === 'shipping' && (
            <ShippingStep
              shippingInfo={shippingInfo}
              methods={SHIPPING_METHODS}
              selectedMethod={selectedShippingMethod}
              onSubmit={handleShippingSubmit}
              onBack={goBack}
            />
          )}
          {currentStep === 'payment' && (
            <PaymentStep
              shippingInfo={shippingInfo}
              shippingMethod={SHIPPING_METHODS.find(m => m.id === selectedShippingMethod)!}
              onSubmit={handlePaymentSubmit}
              onBack={goBack}
            />
          )}
        </div>

        {/* Right Column: Order Summary */}
        <aside className="order-1 lg:order-2">
          <OrderSummary
            items={items}
            subtotal={subtotal}
            shippingCost={shippingCost}
            total={total}
          />
        </aside>
      </div>
    </div>
  )
}
