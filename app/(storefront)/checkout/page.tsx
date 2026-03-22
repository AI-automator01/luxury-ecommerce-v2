import { Metadata } from 'next'
import { CheckoutFlow } from '@/components/checkout/checkout-flow'

export const metadata: Metadata = {
  title: 'Checkout — Veridian',
  description: 'Complete your order securely.',
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background">
      <CheckoutFlow />
    </main>
  )
}
