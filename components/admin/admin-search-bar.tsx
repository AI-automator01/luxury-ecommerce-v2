'use client'

import { useState, useEffect, useRef, useCallback } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { Search, X, ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import { ADMIN_PRODUCTS, formatTTD, type AdminProduct } from '@/lib/admin-data'

/* -------------------------------------------------------------------------- */
/*                           AdminSearchBar                                    */
/* -------------------------------------------------------------------------- */

export function AdminSearchBar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [mobileExpanded, setMobileExpanded] = useState(false)
  const [activeIndex, setActiveIndex] = useState(-1)

  const inputRef = useRef<HTMLInputElement>(null)
  const mobileInputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)

  const results: AdminProduct[] = query.trim().length > 0
    ? ADMIN_PRODUCTS.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase()) ||
        p.category.toLowerCase().includes(query.toLowerCase())
      ).slice(0, 6)
    : []

  // CMD+K / CTRL+K shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
      if (e.key === 'Escape') {
        setOpen(false)
        setMobileExpanded(false)
        setQuery('')
        setActiveIndex(-1)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
        setActiveIndex(-1)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  // Focus mobile input when expanded
  useEffect(() => {
    if (mobileExpanded) {
      setTimeout(() => mobileInputRef.current?.focus(), 50)
    }
  }, [mobileExpanded])

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (results.length === 0) return
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIndex((i) => Math.min(i + 1, results.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIndex((i) => Math.max(i - 1, -1))
      }
    },
    [results.length]
  )

  const handleClear = () => {
    setQuery('')
    setOpen(false)
    setActiveIndex(-1)
    inputRef.current?.focus()
  }

  const handleResultClick = () => {
    setQuery('')
    setOpen(false)
    setMobileExpanded(false)
    setActiveIndex(-1)
  }

  /* ------------------------------------------------------------------------ */
  /*                             Dropdown                                      */
  /* ------------------------------------------------------------------------ */

  const Dropdown = ({ items }: { items: AdminProduct[] }) => (
    <div
      role="listbox"
      aria-label="Search results"
      className={cn(
        'absolute left-0 right-0 top-full mt-2 z-[80]',
        'rounded-sm border border-border/60 shadow-xl',
        'bg-background/80 backdrop-blur-2xl backdrop-saturate-150',
        'overflow-hidden'
      )}
    >
      {items.length === 0 ? (
        <div className="px-5 py-6 text-center">
          <p className="font-sans text-sm text-muted-foreground">No products found for &quot;{query}&quot;</p>
        </div>
      ) : (
        <>
          <div className="px-4 py-2.5 border-b border-border/40">
            <p className="font-sans text-[10px] tracking-[0.14em] uppercase text-muted-foreground/60">
              Products — {items.length} result{items.length !== 1 ? 's' : ''}
            </p>
          </div>
          <ul>
            {items.map((product, i) => (
              <li key={product.id} role="option" aria-selected={i === activeIndex}>
                <Link
                  href={`/admin/products`}
                  onClick={handleResultClick}
                  className={cn(
                    'flex items-center gap-4 px-4 py-3.5 transition-colors',
                    'border-b border-border/30 last:border-none',
                    i === activeIndex
                      ? 'bg-[#006341]/8 text-foreground'
                      : 'hover:bg-muted/60'
                  )}
                >
                  {/* Thumbnail */}
                  <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-sm border border-border/50 bg-muted">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      sizes="40px"
                      className="object-cover"
                    />
                  </div>

                  {/* Info */}
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-sm font-medium leading-tight text-foreground truncate">
                      {product.name}
                    </p>
                    <p className="mt-0.5 font-sans text-xs text-muted-foreground">
                      {product.category}
                    </p>
                  </div>

                  {/* Price */}
                  <span className="shrink-0 font-sans text-sm tabular-nums text-foreground/80">
                    {formatTTD(product.price)}
                  </span>

                  <ArrowRight className="h-3.5 w-3.5 shrink-0 text-muted-foreground/40" strokeWidth={1.5} />
                </Link>
              </li>
            ))}
          </ul>

          {/* Footer hint */}
          <div className="flex items-center justify-between px-4 py-2.5 border-t border-border/40 bg-muted/30">
            <p className="font-sans text-[10px] text-muted-foreground/50">
              Navigate with ↑ ↓ — open with ↵
            </p>
            <Link
              href="/admin/products"
              onClick={handleResultClick}
              className="font-sans text-[10px] tracking-wide text-[#006341] hover:underline"
            >
              View all products
            </Link>
          </div>
        </>
      )}
    </div>
  )

  /* ------------------------------------------------------------------------ */
  /*                        Mobile full-screen overlay                         */
  /* ------------------------------------------------------------------------ */

  const MobileOverlay = () => (
    <div
      className={cn(
        'fixed inset-0 z-[90] flex flex-col',
        'bg-background/95 backdrop-blur-2xl backdrop-saturate-150',
        'transition-all duration-200',
        mobileExpanded ? 'opacity-100' : 'opacity-0 pointer-events-none'
      )}
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 border-b border-border/50 px-5 py-4">
        <Search className="h-4 w-4 shrink-0 text-muted-foreground" strokeWidth={1.5} />
        <input
          ref={mobileInputRef}
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Search products..."
          autoComplete="off"
          className={cn(
            'flex-1 bg-transparent font-sans text-base text-foreground',
            'placeholder:text-muted-foreground/60 outline-none'
          )}
        />
        <button
          onClick={() => { setMobileExpanded(false); setQuery(''); setActiveIndex(-1) }}
          aria-label="Close search"
          className="font-sans text-xs tracking-wide text-muted-foreground hover:text-foreground transition-colors"
        >
          Cancel
        </button>
      </div>

      {/* Results */}
      <div className="flex-1 overflow-y-auto">
        {query.trim() === '' ? (
          <div className="flex flex-col items-center justify-center py-20 px-8 gap-3">
            <Search className="h-8 w-8 text-muted-foreground/30" strokeWidth={1} />
            <p className="font-serif text-lg text-muted-foreground/50 text-center">
              Search for products, categories&hellip;
            </p>
          </div>
        ) : results.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 px-8">
            <p className="font-sans text-sm text-muted-foreground">
              No products found for &quot;{query}&quot;
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-border/40">
            {results.map((product, i) => (
              <li key={product.id}>
                <Link
                  href="/admin/products"
                  onClick={handleResultClick}
                  className={cn(
                    'flex items-center gap-4 px-5 py-4 transition-colors',
                    i === activeIndex ? 'bg-[#006341]/8' : 'hover:bg-muted/50'
                  )}
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-sm border border-border/50 bg-muted">
                    <Image
                      src={product.thumbnail}
                      alt={product.name}
                      fill
                      sizes="48px"
                      className="object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-serif text-base font-medium text-foreground truncate">{product.name}</p>
                    <p className="font-sans text-sm text-muted-foreground">{product.category}</p>
                  </div>
                  <span className="shrink-0 font-sans text-sm tabular-nums text-foreground/80">
                    {formatTTD(product.price)}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )

  /* ------------------------------------------------------------------------ */
  /*                               Render                                      */
  /* ------------------------------------------------------------------------ */

  return (
    <>
      {/* ── Desktop search bar ─────────────────────────────────────────────── */}
      <div
        ref={containerRef}
        className="relative hidden lg:flex items-center"
        style={{ minWidth: 260, maxWidth: 380, width: '100%' }}
      >
        <div
          className={cn(
            'relative flex w-full items-center gap-2.5',
            'rounded-full border px-4 py-2',
            'bg-white/40 backdrop-blur-md backdrop-saturate-150',
            'transition-all duration-150',
            open && results.length >= 0 && query.trim().length > 0
              ? 'border-[#006341]/60 ring-1 ring-[#006341]/30 shadow-sm'
              : 'border-border/50 hover:border-border/80'
          )}
        >
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={1.5} />

          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIndex(-1) }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search products…"
            autoComplete="off"
            aria-label="Search products"
            aria-expanded={open && results.length > 0}
            aria-controls="admin-search-results"
            aria-autocomplete="list"
            className={cn(
              'flex-1 min-w-0 bg-transparent font-sans text-sm text-foreground',
              'placeholder:text-muted-foreground/50 outline-none'
            )}
          />

          {/* Clear button */}
          {query.length > 0 ? (
            <button
              onClick={handleClear}
              aria-label="Clear search"
              className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-3 w-3" strokeWidth={1.5} />
            </button>
          ) : (
            /* CMD+K hint */
            <kbd className="hidden xl:inline-flex items-center gap-0.5 shrink-0 select-none">
              <span className="font-sans text-[10px] text-muted-foreground/50 border border-border/40 rounded px-1 py-0.5 leading-none">
                ⌘K
              </span>
            </kbd>
          )}
        </div>

        {/* Dropdown */}
        {open && query.trim().length > 0 && (
          <div id="admin-search-results">
            <Dropdown items={results} />
          </div>
        )}
      </div>

      {/* ── Mobile search icon ─────────────────────────────────────────────── */}
      <button
        className="lg:hidden flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Open search"
        onClick={() => setMobileExpanded(true)}
      >
        <Search className="h-4 w-4" strokeWidth={1.5} />
      </button>

      {/* ── Mobile overlay ─────────────────────────────────────────────────── */}
      <MobileOverlay />
    </>
  )
}
