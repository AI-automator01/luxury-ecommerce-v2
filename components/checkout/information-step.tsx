'use client'

import { useState } from 'react'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { ShippingInfo } from './checkout-flow'

interface InformationStepProps {
  initialValues: ShippingInfo
  onSubmit: (info: ShippingInfo) => void
}

const COUNTRIES = [
  'United States',
  'Canada',
  'United Kingdom',
  'Australia',
  'Germany',
  'France',
  'Japan',
]

const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado',
  'Connecticut', 'Delaware', 'Florida', 'Georgia', 'Hawaii', 'Idaho',
  'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana',
  'Maine', 'Maryland', 'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi',
  'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma',
  'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina', 'South Dakota',
  'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington',
  'West Virginia', 'Wisconsin', 'Wyoming',
]

export function InformationStep({ initialValues, onSubmit }: InformationStepProps) {
  const [formData, setFormData] = useState<ShippingInfo>(initialValues)
  const [errors, setErrors] = useState<Partial<Record<keyof ShippingInfo, string>>>({})

  const updateField = (field: keyof ShippingInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }))
    }
  }

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ShippingInfo, string>> = {}

    if (!formData.email) {
      newErrors.email = 'Email is required'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!formData.firstName) newErrors.firstName = 'First name is required'
    if (!formData.lastName) newErrors.lastName = 'Last name is required'
    if (!formData.address) newErrors.address = 'Address is required'
    if (!formData.city) newErrors.city = 'City is required'
    if (!formData.country) newErrors.country = 'Country is required'
    if (!formData.state) newErrors.state = 'State/Province is required'
    if (!formData.postalCode) newErrors.postalCode = 'Postal code is required'

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (validate()) {
      onSubmit(formData)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Contact Information */}
      <section>
        <h2 className="font-serif text-xl text-foreground">Contact Information</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          We&apos;ll use this to send your order confirmation.
        </p>

        <div className="mt-6 space-y-4">
          <div>
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={e => updateField('email', e.target.value)}
              className="mt-1.5"
              aria-invalid={!!errors.email}
            />
            {errors.email && (
              <p className="mt-1 text-xs text-destructive">{errors.email}</p>
            )}
          </div>
        </div>
      </section>

      {/* Shipping Address */}
      <section>
        <h2 className="font-serif text-xl text-foreground">Shipping Address</h2>

        <div className="mt-6 space-y-4">
          {/* Name Row */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                type="text"
                autoComplete="given-name"
                value={formData.firstName}
                onChange={e => updateField('firstName', e.target.value)}
                className="mt-1.5"
                aria-invalid={!!errors.firstName}
              />
              {errors.firstName && (
                <p className="mt-1 text-xs text-destructive">{errors.firstName}</p>
              )}
            </div>
            <div>
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                type="text"
                autoComplete="family-name"
                value={formData.lastName}
                onChange={e => updateField('lastName', e.target.value)}
                className="mt-1.5"
                aria-invalid={!!errors.lastName}
              />
              {errors.lastName && (
                <p className="mt-1 text-xs text-destructive">{errors.lastName}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div>
            <Label htmlFor="address">Street Address</Label>
            <Input
              id="address"
              type="text"
              autoComplete="address-line1"
              value={formData.address}
              onChange={e => updateField('address', e.target.value)}
              className="mt-1.5"
              aria-invalid={!!errors.address}
            />
            {errors.address && (
              <p className="mt-1 text-xs text-destructive">{errors.address}</p>
            )}
          </div>

          {/* Apartment */}
          <div>
            <Label htmlFor="apartment">
              Apartment, Suite, etc. <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="apartment"
              type="text"
              autoComplete="address-line2"
              value={formData.apartment}
              onChange={e => updateField('apartment', e.target.value)}
              className="mt-1.5"
            />
          </div>

          {/* City / State / Postal */}
          <div className="grid gap-4 sm:grid-cols-3">
            <div>
              <Label htmlFor="city">City</Label>
              <Input
                id="city"
                type="text"
                autoComplete="address-level2"
                value={formData.city}
                onChange={e => updateField('city', e.target.value)}
                className="mt-1.5"
                aria-invalid={!!errors.city}
              />
              {errors.city && (
                <p className="mt-1 text-xs text-destructive">{errors.city}</p>
              )}
            </div>
            <div>
              <Label htmlFor="state">State / Province</Label>
              <Select
                value={formData.state}
                onValueChange={value => updateField('state', value)}
              >
                <SelectTrigger id="state" className="mt-1.5 w-full">
                  <SelectValue placeholder="Select" />
                </SelectTrigger>
                <SelectContent>
                  {US_STATES.map(state => (
                    <SelectItem key={state} value={state}>
                      {state}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {errors.state && (
                <p className="mt-1 text-xs text-destructive">{errors.state}</p>
              )}
            </div>
            <div>
              <Label htmlFor="postalCode">Postal Code</Label>
              <Input
                id="postalCode"
                type="text"
                autoComplete="postal-code"
                value={formData.postalCode}
                onChange={e => updateField('postalCode', e.target.value)}
                className="mt-1.5"
                aria-invalid={!!errors.postalCode}
              />
              {errors.postalCode && (
                <p className="mt-1 text-xs text-destructive">{errors.postalCode}</p>
              )}
            </div>
          </div>

          {/* Country */}
          <div>
            <Label htmlFor="country">Country</Label>
            <Select
              value={formData.country}
              onValueChange={value => updateField('country', value)}
            >
              <SelectTrigger id="country" className="mt-1.5 w-full">
                <SelectValue placeholder="Select country" />
              </SelectTrigger>
              <SelectContent>
                {COUNTRIES.map(country => (
                  <SelectItem key={country} value={country}>
                    {country}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.country && (
              <p className="mt-1 text-xs text-destructive">{errors.country}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <Label htmlFor="phone">
              Phone <span className="text-muted-foreground">(optional)</span>
            </Label>
            <Input
              id="phone"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={e => updateField('phone', e.target.value)}
              className="mt-1.5"
            />
            <p className="mt-1 text-xs text-muted-foreground">
              For delivery updates only
            </p>
          </div>
        </div>
      </section>

      {/* Submit */}
      <Button
        type="submit"
        size="lg"
        className="w-full bg-veridian text-veridian-foreground hover:bg-veridian/90"
      >
        Continue to Shipping
      </Button>
    </form>
  )
}
