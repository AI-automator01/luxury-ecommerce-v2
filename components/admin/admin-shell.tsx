'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Package,
  PackagePlus,
  ShoppingCart,
  ChevronRight,
  Menu,
  X,
  Home,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { AdminSearchBar } from '@/components/admin/admin-search-bar'

/* -------------------------------------------------------------------------- */
/*                              Navigation config                              */
/* -------------------------------------------------------------------------- */

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/admin',              icon: LayoutDashboard, exact: true  },
  { label: 'Products',  href: '/admin/products',     icon: Package,         exact: true  },
  { label: 'Add New',   href: '/admin/products/new', icon: PackagePlus,     exact: true  },
  { label: 'Orders',    href: '/admin/orders',       icon: ShoppingCart,    exact: false },
]

/* -------------------------------------------------------------------------- */
/*                          Breadcrumb helper                                  */
/* -------------------------------------------------------------------------- */

function useBreadcrumbs(pathname: string) {
  const segments = pathname.split('/').filter(Boolean)
  const crumbs = segments.map((seg, i) => ({
    label: seg.charAt(0).toUpperCase() + seg.slice(1).replace(/-/g, ' '),
    href: '/' + segments.slice(0, i + 1).join('/'),
    isCurrent: i === segments.length - 1,
  }))
  return [{ label: 'Home', href: '/', isCurrent: false }, ...crumbs]
}

/* -------------------------------------------------------------------------- */
/*                              Breadcrumb bar                                 */
/* -------------------------------------------------------------------------- */

function Breadcrumbs() {
  const pathname = usePathname()
  const crumbs = useBreadcrumbs(pathname)

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex items-center justify-between gap-4 px-6 py-3.5 border-b border-border/50 bg-background/70 backdrop-blur-sm"
    >
      <ol className="flex items-center gap-1.5 min-w-0">
        {crumbs.map((crumb, i) => (
          <li key={crumb.href} className="flex items-center gap-1.5 min-w-0">
            {i > 0 && (
              <ChevronRight
                className="h-3.5 w-3.5 shrink-0 text-muted-foreground/50"
                strokeWidth={1.5}
              />
            )}
            {crumb.isCurrent ? (
              <span
                aria-current="page"
                className="font-serif text-sm font-semibold tracking-tight text-foreground truncate"
              >
                {crumb.label}
              </span>
            ) : (
              <Link
                href={crumb.href}
                className="flex items-center gap-1 font-sans text-xs tracking-wide text-muted-foreground transition-colors hover:text-foreground"
              >
                {i === 0 && <Home className="h-3 w-3 shrink-0" strokeWidth={1.5} />}
                <span className="truncate">{crumb.label}</span>
              </Link>
            )}
          </li>
        ))}
      </ol>

      <AdminSearchBar />
    </nav>
  )
}

/* -------------------------------------------------------------------------- */
/*                              Admin sidebar                                  */
/* -------------------------------------------------------------------------- */

function AdminSidebar({ onClose }: { onClose?: () => void }) {
  const pathname = usePathname()

  return (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border/50 px-6">
        <Link
          href="/"
          onClick={onClose}
          className="font-serif text-xl tracking-[0.12em] uppercase text-foreground"
        >
          Veridian
        </Link>
        {onClose && (
          <button
            onClick={onClose}
            aria-label="Close menu"
            className="lg:hidden text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="h-4 w-4" strokeWidth={1.5} />
          </button>
        )}
      </div>

      <div className="px-6 pb-2 pt-6">
        <p className="font-sans text-[10px] tracking-[0.18em] uppercase text-muted-foreground/60">
          Navigation
        </p>
      </div>

      <nav className="flex-1 px-3 pb-4" aria-label="Admin navigation">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = item.exact
            ? pathname === item.href
            : pathname === item.href || pathname.startsWith(item.href + '/')

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              aria-current={isActive ? 'page' : undefined}
              className={cn(
                'group relative flex items-center gap-3 rounded-sm px-3 py-2.5 mb-0.5',
                'font-sans text-sm transition-all duration-150',
                isActive
                  ? 'bg-[#006341]/10 text-[#006341]'
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground'
              )}
            >
              <Icon
                className={cn(
                  'h-4 w-4 shrink-0 transition-colors',
                  isActive
                    ? 'text-[#006341]'
                    : 'text-muted-foreground group-hover:text-foreground'
                )}
                strokeWidth={1.5}
              />
              <span className="flex-1 truncate">{item.label}</span>
              {isActive && (
                <span
                  className="ml-auto h-1.5 w-1.5 shrink-0 rounded-full bg-[#006341]"
                  aria-hidden="true"
                />
              )}
            </Link>
          )
        })}
      </nav>

      <div className="border-t border-border/50 p-4">
        <p className="font-sans text-[10px] tracking-widest uppercase text-muted-foreground/50">
          Admin Panel v1.0
        </p>
      </div>
    </div>
  )
}

/* -------------------------------------------------------------------------- */
/*                     AdminShell — client interactive wrapper                 */
/* -------------------------------------------------------------------------- */

export function AdminShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background">

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed inset-y-0 left-0 z-50 w-60 flex-col border-r border-border/50 bg-background/70 backdrop-blur-xl">
        <AdminSidebar />
      </aside>

      {/* Mobile overlay scrim */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-foreground/20 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Mobile slide-in sidebar */}
      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 w-64 flex flex-col border-r border-border/50',
          'bg-background/90 backdrop-blur-xl transition-transform duration-200 ease-out lg:hidden',
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        )}
        aria-label="Mobile admin navigation"
      >
        <AdminSidebar onClose={() => setMobileOpen(false)} />
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col lg:pl-60 min-w-0">

        {/* Mobile top bar */}
        <div className="flex h-12 items-center gap-3 border-b border-border/50 px-4 lg:hidden bg-background/80 backdrop-blur-sm">
          <button
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            <Menu className="h-4 w-4" strokeWidth={1.5} />
          </button>
          <span className="font-serif text-sm tracking-[0.1em] uppercase text-foreground">
            Veridian Admin
          </span>
        </div>

        {/* Breadcrumb + search bar */}
        <Breadcrumbs />

        {/* Page content */}
        <main className="flex-1">
          {children}
        </main>
      </div>
    </div>
  )
}
