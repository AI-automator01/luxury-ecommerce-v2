'use client'

import { useState } from 'react'
import { CreditCard, Lock } from 'lucide-react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Separator } from '@/components/ui/separator'
import type { ShippingInfo, ShippingMethod } from './checkout-flow'

interface PaymentStepProps {
  shippingInfo: ShippingInfo
  shippingMethod: ShippingMethod
  onSubmit: () => void
  onBack: () => void
}

interface PaymentInfo {
  cardNumber: string
  cardHolder: string
  expiry: string
  cvc: string
}

export function PaymentStep({
  shippingInfo,
  shippingMethod,
  onSubmit,
  onBack,
}: PaymentStepProps) {
  const [paymentInfo, setPaymentInfo] = useState<PaymentInfo>({
    cardNumber: '',
    cardHolder: '',
    expiry: '',
    cvc: '',
  })
  const [errors, setErrors] = useState<Partial<Record<keyof PaymentInfo, string>>>({})
  const [isProcessing, setIsProcessing] = useState(false)

  const updateField = (field: keyof PaymentInfo, value: string) => {
    // Format card number with spaces
    if (field === 'cardNumber') {
      value = value.replace(/\s/g, '').replace(/(\d{4})/g, '$1 ').trim()
      if (value.length > 19) return
    }
    // Format expiry as MM/YY
    if (field === 'expiry') {
      value = value.replace(/\D/g, '')
      if (value.length >= 2) {
        value = value.slice(0, 2) + '/' + value.slice(2, 4)
      }
      if (value.length > 5) return
    }
    // Limit CVC to 4 digits
    if (field === 'cvc') {
      value = value.replace(/\D/g, '')
      if (value.length > 4) return
    }

    setPaymentInfo(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof PaymentInfo, string>> = {}
    const cardDigits = paymentInfo.cardNumber.replace(/\s/g, '')

    if (!cardDigits || cardDigits.length < 15) {
      newErrors.cardNumber = 'Please enter a valid card number'
    }
    if (!paymentInfo.cardHolder) {
      newErrors.cardHolder = 'Cardholder name is required'
    }
    if (!paymentInfo.expiry || paymentInfo.expiry.length < 5) {
      newErrors.expiry = 'Please enter a valid expiry'
    }
    if (!paymentInfo.cvc || paymentInfo.cvc.length < 3) {
      newErrors.cvc = 'Please enter a valid CVC'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return

    setIsProcessing(true)
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 1500))
    setIsProcessing(false)
    onSubmit()
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Order Summary Cards */}
      <div className="space-y-3">
        {/* Shipping Address */}
        <div className="rounded border border-border bg-muted/30 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Ship to
              </p>
              <p className="mt-1 text-sm text-foreground">
                {shippingInfo.firstName} {shippingInfo.lastName}
              </p>
              <p className="text-sm text-muted-foreground">
                {shippingInfo.address}, {shippingInfo.city}, {shippingInfo.state}{' '}
                {shippingInfo.postalCode}
              </p>
            </div>
          </div>
        </div>

        {/* Shipping Method */}
        <div className="rounded border border-border bg-muted/30 p-4">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-xs uppercase tracking-wide text-muted-foreground">
                Shipping method
              </p>
              <p className="mt-1 text-sm text-foreground">{shippingMethod.name}</p>
              <p className="text-sm text-muted-foreground">
                {shippingMethod.estimatedDays}
              </p>
            </div>
            <span className="text-sm font-medium text-foreground">
              {shippingMethod.price === 0 ? 'Free' : `$${shippingMethod.price.toFixed(2)}`}
            </span>
          </div>
        </div>
      </div>

      <Separator />

      {/* Payment Information */}
      <section>
        <div className="flex items-center gap-2">
          <CreditCard className="size-5 text-muted-foreground" />
          <h2 className="font-serif text-xl text-foreground">Payment</h2>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">
          All transactions are secure and encrypted.
        </p>

        <div className="mt-6 space-y-4 rounded border border-border p-4">
          {/* Card Number */}
          <div>
            <Label htmlFor="cardNumber">Card Number</Label>
            <Input
              id="cardNumber"
              type="text"
              inputMode="numeric"
              autoComplete="cc-number"
              placeholder="1234 5678 9012 3456"
              value={paymentInfo.cardNumber}
              onChange={e => updateField('cardNumber', e.target.value)}
              className="mt-1.5 font-mono"
              aria-invalid={!!errors.cardNumber}
            />
            {errors.cardNumber && (
              <p className="mt-1 text-xs text-destructive">{errors.cardNumber}</p>
            )}
          </div>

          {/* Cardholder Name */}
          <div>
            <Label htmlFor="cardHolder">Cardholder Name</Label>
            <Input
              id="cardHolder"
              type="text"
              autoComplete="cc-name"
              placeholder="Name on card"
              value={paymentInfo.cardHolder}
              onChange={e => updateField('cardHolder', e.target.value)}
              className="mt-1.5"
              aria-invalid={!!errors.cardHolder}
            />
            {errors.cardHolder && (
              <p className="mt-1 text-xs text-destructive">{errors.cardHolder}</p>
            )}
          </div>

          {/* Expiry and CVC */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="expiry">Expiry Date</Label>
              <Input
                id="expiry"
                type="text"
                inputMode="numeric"
                autoComplete="cc-exp"
                placeholder="MM/YY"
                value={paymentInfo.expiry}
                onChange={e => updateField('expiry', e.target.value)}
                className="mt-1.5 font-mono"
                aria-invalid={!!errors.expiry}
              />
              {errors.expiry && (
                <p className="mt-1 text-xs text-destructive">{errors.expiry}</p>
              )}
            </div>
            <div>
              <Label htmlFor="cvc">Security Code</Label>
              <Input
                id="cvc"
                type="text"
                inputMode="numeric"
                autoComplete="cc-csc"
                placeholder="CVC"
                value={paymentInfo.cvc}
                onChange={e => updateField('cvc', e.target.value)}
                className="mt-1.5 font-mono"
                aria-invalid={!!errors.cvc}
              />
              {errors.cvc && (
                <p className="mt-1 text-xs text-destructive">{errors.cvc}</p>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={onBack}
          disabled={isProcessing}
          className="order-2 text-sm text-muted-foreground underline underline-offset-2 hover:text-foreground disabled:opacity-50 sm:order-1"
        >
          Return to Shipping
        </button>
        <Button
          type="submit"
          size="lg"
          disabled={isProcessing}
          className="order-1 w-full bg-veridian text-veridian-foreground hover:bg-veridian/90 sm:order-2 sm:w-auto"
        >
          {isProcessing ? (
            'Processing...'
          ) : (
            <>
              <Lock className="mr-2 size-4" />
              Complete Order
            </>
          )}
        </Button>
      </div>

      {/* Security Notice */}
      <p className="text-center text-xs text-muted-foreground">
        <Lock className="mr-1 inline-block size-3" />
        Your payment information is encrypted and secure.
      </p>
    </form>
  )
}
