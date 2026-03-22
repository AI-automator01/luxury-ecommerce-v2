'use client'

import { useState } from 'react'
import { Slider } from '@/components/ui/slider'
import { Checkbox } from '@/components/ui/checkbox'
import { Label } from '@/components/ui/label'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Button } from '@/components/ui/button'

export type Filters = {
  categories: string[]
  priceRange: [number, number]
  sortBy: string
}

const CATEGORIES = [
  { id: 'apparel', label: 'Apparel' },
  { id: 'homeware', label: 'Homeware' },
  { id: 'textiles', label: 'Textiles' },
  { id: 'ceramics', label: 'Ceramics' },
  { id: 'accessories', label: 'Accessories' },
  { id: 'stationery', label: 'Stationery' },
]

const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'newest', label: 'Newest' },
  { value: 'name-asc', label: 'Name: A – Z' },
]

const PRICE_MIN = 0
const PRICE_MAX = 500

interface FiltersProps {
  filters: Filters
  onChange: (filters: Filters) => void
  onClear: () => void
  activeCount: number
}

export function PlpFilters({ filters, onChange, onClear, activeCount }: FiltersProps) {
  function toggleCategory(id: string) {
    const next = filters.categories.includes(id)
      ? filters.categories.filter((c) => c !== id)
      : [...filters.categories, id]
    onChange({ ...filters, categories: next })
  }

  function handlePriceChange(value: number[]) {
    onChange({ ...filters, priceRange: [value[0], value[1]] as [number, number] })
  }

  function handleSortChange(value: string) {
    onChange({ ...filters, sortBy: value })
  }

  return (
    <aside className="w-full font-sans">
      {/* Header row */}
      <div className="flex items-center justify-between pb-5 border-b border-border">
        <h2 className="text-[0.7rem] tracking-[0.16em] uppercase text-muted-foreground">
          Filters
          {activeCount > 0 && (
            <span className="ml-2 inline-flex h-4 w-4 items-center justify-center rounded-full bg-foreground text-[0.6rem] text-background">
              {activeCount}
            </span>
          )}
        </h2>
        {activeCount > 0 && (
          <button
            onClick={onClear}
            className="text-[0.65rem] tracking-[0.1em] uppercase text-muted-foreground underline underline-offset-2 hover:text-foreground transition-colors"
          >
            Clear all
          </button>
        )}
      </div>

      {/* Sort By — always visible on desktop */}
      <div className="py-5 border-b border-border">
        <p className="mb-3 text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground">
          Sort By
        </p>
        <Select value={filters.sortBy} onValueChange={handleSortChange}>
          <SelectTrigger className="h-9 rounded-none border-border text-sm focus:ring-veridian">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="rounded-none">
            {SORT_OPTIONS.map((opt) => (
              <SelectItem key={opt.value} value={opt.value} className="text-sm">
                {opt.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Accordion filters */}
      <Accordion type="multiple" defaultValue={['categories', 'price']} className="w-full">

        {/* Categories */}
        <AccordionItem value="categories" className="border-b border-border">
          <AccordionTrigger className="py-4 text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground hover:no-underline hover:text-foreground">
            Category
          </AccordionTrigger>
          <AccordionContent className="pb-5">
            <ul className="flex flex-col gap-3">
              {CATEGORIES.map(({ id, label }) => (
                <li key={id} className="flex items-center gap-2.5">
                  <Checkbox
                    id={`cat-${id}`}
                    checked={filters.categories.includes(id)}
                    onCheckedChange={() => toggleCategory(id)}
                    className="rounded-none border-border data-[state=checked]:bg-foreground data-[state=checked]:border-foreground"
                  />
                  <Label
                    htmlFor={`cat-${id}`}
                    className="cursor-pointer text-sm font-normal text-foreground/80 hover:text-foreground"
                  >
                    {label}
                  </Label>
                </li>
              ))}
            </ul>
          </AccordionContent>
        </AccordionItem>

        {/* Price Range */}
        <AccordionItem value="price" className="border-b border-border">
          <AccordionTrigger className="py-4 text-[0.7rem] tracking-[0.14em] uppercase text-muted-foreground hover:no-underline hover:text-foreground">
            Price Range
          </AccordionTrigger>
          <AccordionContent className="pb-6">
            <div className="px-1">
              <Slider
                min={PRICE_MIN}
                max={PRICE_MAX}
                step={5}
                value={[filters.priceRange[0], filters.priceRange[1]]}
                onValueChange={handlePriceChange}
                className="[&_[data-slot=slider-range]]:bg-foreground [&_[data-slot=slider-thumb]]:border-foreground [&_[data-slot=slider-thumb]]:rounded-none"
              />
              <div className="mt-4 flex justify-between">
                <span className="text-xs text-muted-foreground">${filters.priceRange[0]}</span>
                <span className="text-xs text-muted-foreground">${filters.priceRange[1]}</span>
              </div>
            </div>
          </AccordionContent>
        </AccordionItem>

      </Accordion>
    </aside>
  )
}
