'use client'

import { Check } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { CheckoutStep } from './checkout-flow'

interface CheckoutStepperProps {
  currentStep: CheckoutStep
}

const STEPS = [
  { id: 'information' as const, label: 'Information', number: 1 },
  { id: 'shipping' as const, label: 'Shipping', number: 2 },
  { id: 'payment' as const, label: 'Payment', number: 3 },
]

export function CheckoutStepper({ currentStep }: CheckoutStepperProps) {
  const currentIndex = STEPS.findIndex(s => s.id === currentStep)

  return (
    <nav aria-label="Checkout progress" className="mx-auto max-w-md">
      <ol className="flex items-center justify-between">
        {STEPS.map((step, index) => {
          const isComplete = index < currentIndex
          const isCurrent = step.id === currentStep

          return (
            <li key={step.id} className="flex items-center">
              <div className="flex flex-col items-center">
                {/* Step Circle */}
                <div
                  className={cn(
                    'flex size-8 items-center justify-center rounded-full border text-xs font-medium transition-colors',
                    isComplete && 'border-veridian bg-veridian text-veridian-foreground',
                    isCurrent && 'border-foreground bg-foreground text-background',
                    !isComplete && !isCurrent && 'border-border bg-background text-muted-foreground'
                  )}
                >
                  {isComplete ? <Check className="size-4" /> : step.number}
                </div>
                {/* Step Label */}
                <span
                  className={cn(
                    'mt-2 text-xs',
                    isCurrent && 'font-medium text-foreground',
                    isComplete && 'text-foreground',
                    !isComplete && !isCurrent && 'text-muted-foreground'
                  )}
                >
                  {step.label}
                </span>
              </div>

              {/* Connector Line */}
              {index < STEPS.length - 1 && (
                <div
                  className={cn(
                    'mx-4 h-px w-16 sm:w-24',
                    index < currentIndex ? 'bg-veridian' : 'bg-border'
                  )}
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
