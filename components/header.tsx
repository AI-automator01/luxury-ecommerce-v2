'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ShoppingBag,
  Search,
  User,
  X,
  Menu,
  LayoutDashboard,
  Package,
  ShoppingCart,
  Settings,
  LogOut,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTitle,
} from '@/components/ui/sheet'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useCart } from '@/context/cart-context'
import { CartDrawer } from '@/components/cart-drawer'

const NAV_LINKS = [
  { label: 'New Arrivals', href: '/new' },
  { label: 'Collections', href: '/collections' },
  { label: 'Materials', href: '/materials' },
  { label: 'Atelier', href: '/atelier' },
  { label: 'Journal', href: '/journal' },
]

// ─── Account nav items ────────────────────────────────────────────────────────

const ACCOUNT_NAV = [
  {
    label: 'Admin Dashboard',
    href: '/admin',
    icon: LayoutDashboard,
    section: 'Admin',
  },
  {
    label: 'Manage Products',
    href: '/admin/products',
    icon: Package,
    section: null,
  },
  {
    label: 'My Orders',
    href: '/orders',
    icon: ShoppingCart,
    section: 'Account',
  },
  {
    label: 'Account Settings',
    href: '/account',
    icon: Settings,
    section: null,
  },
]

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [accountOpen, setAccountOpen] = useState(false)
  const { totalItems, openDrawer } = useCart()

  return (
    <header
      className={cn(
        'sticky top-0 z-50 w-full',
        'border-b border-border/40',
        'bg-background/70 backdrop-blur-xl backdrop-saturate-150',
        'transition-shadow duration-300'
      )}
    >
      {/* Announcement bar */}
      <div className="border-b border-border/30 bg-foreground text-primary-foreground">
        <p className="py-2 text-center font-sans text-xs tracking-[0.12em] uppercase text-primary-foreground/80">
          Complimentary shipping on orders over £250 — Free returns within 30 days
        </p>
      </div>

      {/* Main nav row */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 md:px-8">
        {/* Left — desktop nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.slice(0, 3).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="font-sans text-[0.8rem] tracking-[0.08em] uppercase text-foreground/70 transition-colors hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Centre — wordmark */}
        <Link
          href="/"
          className="absolute left-1/2 -translate-x-1/2 font-serif text-xl font-semibold tracking-tight text-foreground select-none"
          aria-label="Veridian — home"
        >
          Veridian
        </Link>

        {/* Right — remaining nav + icons */}
        <div className="flex items-center gap-6 ml-auto">
          <nav className="hidden items-center gap-7 lg:flex" aria-label="Secondary navigation">
            {NAV_LINKS.slice(3).map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-sans text-[0.8rem] tracking-[0.08em] uppercase text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Icon cluster */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              aria-label="Search"
              className="h-9 w-9 rounded-none text-foreground/70 hover:text-foreground hover:bg-transparent"
              onClick={() => setSearchOpen((v) => !v)}
            >
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </Button>

            <Button
              variant="ghost"
              size="icon"
              aria-label="Account"
              className="h-9 w-9 rounded-none text-foreground/70 hover:text-foreground hover:bg-transparent"
              onClick={() => setAccountOpen(true)}
            >
              <User className="h-4 w-4" strokeWidth={1.5} />
            </Button>

            {/* Cart with Veridian badge */}
            <Button
              variant="ghost"
              size="icon"
              aria-label={`Shopping bag — ${totalItems} item${totalItems !== 1 ? 's' : ''}`}
              className="relative h-9 w-9 rounded-none text-foreground/70 hover:text-foreground hover:bg-transparent"
              onClick={openDrawer}
            >
              <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
              {totalItems > 0 && (
                <span
                  aria-hidden="true"
                  className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-veridian text-[9px] font-semibold leading-none text-veridian-foreground"
                >
                  {totalItems}
                </span>
              )}
            </Button>

            {/* Mobile hamburger */}
            <Button
              variant="ghost"
              size="icon"
              aria-label="Open menu"
              className="h-9 w-9 rounded-none text-foreground/70 hover:text-foreground hover:bg-transparent lg:hidden"
              onClick={() => setMobileOpen(true)}
            >
              <Menu className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      </div>

      {/* Search bar — slides in below nav */}
      <div
        className={cn(
          'overflow-hidden border-b border-border/30 transition-all duration-300 ease-in-out',
          searchOpen ? 'max-h-16 opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        <div className="mx-auto flex h-12 max-w-7xl items-center gap-3 px-5 md:px-8">
          <Search className="h-3.5 w-3.5 shrink-0 text-muted-foreground" strokeWidth={1.5} />
          <input
            autoFocus={searchOpen}
            type="search"
            placeholder="Search products, collections, materials…"
            className="h-full w-full bg-transparent font-sans text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
          />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Close search"
            className="h-7 w-7 shrink-0 rounded-none hover:bg-transparent"
            onClick={() => setSearchOpen(false)}
          >
            <X className="h-3.5 w-3.5" strokeWidth={1.5} />
          </Button>
        </div>
      </div>

      {/* Cart drawer — rendered here so it's always in the tree */}
      <CartDrawer />

      {/* ── Account / User sheet (slides from right) ─────────────────────────── */}
      <Sheet open={accountOpen} onOpenChange={setAccountOpen}>
        <SheetContent
          side="right"
          className={cn(
            'flex w-full flex-col gap-0 p-0 sm:max-w-[380px]',
            'z-[60]',
            'bg-background/80 backdrop-blur-2xl backdrop-saturate-150',
            'border-l border-border/40'
          )}
        >
          {/* Header */}
          <div className="flex items-start justify-between px-8 pt-8 pb-6 border-b border-border/30">
            <div>
              <SheetTitle className="font-serif text-2xl font-semibold tracking-tight text-foreground leading-tight">
                Welcome back,
              </SheetTitle>
              <p className="font-serif text-2xl font-semibold tracking-tight text-foreground leading-tight">
                Admin
              </p>
            </div>
            <SheetClose asChild>
              <button
                aria-label="Close account menu"
                className="mt-1 flex h-8 w-8 items-center justify-center text-muted-foreground transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </SheetClose>
          </div>

          {/* Navigation */}
          <nav aria-label="Account navigation" className="flex flex-col flex-1 overflow-y-auto px-8 pt-6">
            {ACCOUNT_NAV.map((item, i) => {
              const Icon = item.icon
              const prevItem = ACCOUNT_NAV[i - 1]
              const showSectionHeader = item.section !== null && item.section !== prevItem?.section

              return (
                <div key={item.href}>
                  {showSectionHeader && (
                    <p className="mb-3 mt-2 font-serif text-xs tracking-[0.12em] uppercase text-muted-foreground">
                      {item.section}
                    </p>
                  )}
                  <Link
                    href={item.href}
                    onClick={() => setAccountOpen(false)}
                    className={cn(
                      'group flex items-center gap-4 py-5 border-b border-border/30',
                      'font-sans text-sm tracking-[0.04em] text-foreground/70',
                      'transition-colors hover:text-foreground'
                    )}
                  >
                    <Icon
                      className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-foreground"
                      strokeWidth={1.5}
                    />
                    {item.label}
                  </Link>
                </div>
              )
            })}
          </nav>

          {/* Logout — pinned to bottom */}
          <div className="px-8 py-8 border-t border-border/30">
            <button
              onClick={() => setAccountOpen(false)}
              className="flex w-full items-center gap-4 font-sans text-sm font-bold tracking-[0.06em] uppercase text-foreground transition-colors hover:text-foreground/60"
            >
              <LogOut className="h-4 w-4 shrink-0" strokeWidth={1.5} />
              Logout
            </button>
          </div>
        </SheetContent>
      </Sheet>

      {/* Mobile nav drawer */}
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="flex w-72 flex-col gap-0 p-0 bg-background">
          <div className="flex items-center justify-between border-b border-border/40 px-6 py-4">
            <SheetTitle className="font-serif text-lg font-semibold tracking-tight text-foreground">
              Veridian
            </SheetTitle>
            <SheetClose asChild>
              <Button
                variant="ghost"
                size="icon"
                aria-label="Close menu"
                className="h-8 w-8 rounded-none hover:bg-transparent"
              >
                <X className="h-4 w-4" strokeWidth={1.5} />
              </Button>
            </SheetClose>
          </div>

          <nav aria-label="Mobile navigation" className="flex flex-col px-6 pt-6 pb-8 gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex items-center border-b border-border/30 py-4 font-sans text-sm tracking-[0.06em] uppercase text-foreground/70 transition-colors hover:text-foreground"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-auto border-t border-border/40 px-6 py-5 flex items-center gap-4">
            <Button variant="ghost" size="icon" aria-label="Account" className="rounded-none hover:bg-transparent" onClick={() => { setMobileOpen(false); setAccountOpen(true) }}>
              <User className="h-4 w-4" strokeWidth={1.5} />
            </Button>
            <Button variant="ghost" size="icon" aria-label="Search" className="rounded-none hover:bg-transparent" onClick={() => { setMobileOpen(false); setSearchOpen(true) }}>
              <Search className="h-4 w-4" strokeWidth={1.5} />
            </Button>
          </div>
        </SheetContent>
      </Sheet>
    </header>
  )
}
