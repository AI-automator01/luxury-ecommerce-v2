'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, Instagram, Twitter, Facebook } from 'lucide-react' // v0-cache-bust-1
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'

const SHOP_LINKS = [
  { label: 'New Arrivals', href: '/new' },
  { label: 'Collections', href: '/collections' },
  { label: 'Materials', href: '/materials' },
  { label: 'Atelier', href: '/atelier' },
  { label: 'Sale', href: '/sale' },
]

const INFO_LINKS = [
  { label: 'Our Story', href: '/story' },
  { label: 'Sustainability', href: '/sustainability' },
  { label: 'Journal', href: '/journal' },
  { label: 'Press', href: '/press' },
  { label: 'Careers', href: '/careers' },
]

const SERVICE_LINKS = [
  { label: 'Shipping & Delivery', href: '/shipping' },
  { label: 'Returns & Exchanges', href: '/returns' },
  { label: 'Size Guide', href: '/size-guide' },
  { label: 'Care Instructions', href: '/care' },
  { label: 'Contact Us', href: '/contact' },
]

const SOCIAL = [
  { label: 'Instagram', href: 'https://instagram.com', Icon: Instagram },
  { label: 'Twitter / X', href: 'https://twitter.com', Icon: Twitter },
  { label: 'Facebook', href: 'https://facebook.com', Icon: Facebook },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-footer-bg text-footer-foreground">
      <div className="mx-auto max-w-7xl px-5 md:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">

          {/* Col 1 — Brand */}
          <div className="flex flex-col gap-5">
            <Link
              href="/"
              className="font-serif text-2xl font-semibold tracking-tight text-footer-foreground"
              aria-label="Veridian home"
            >
              Veridian
            </Link>
            <p className="font-sans text-sm leading-relaxed text-footer-muted max-w-[220px]">
              Objects selected for their material honesty and considered craft. Made to last.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {SOCIAL.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-8 w-8 items-center justify-center border border-footer-border text-footer-muted transition-colors hover:border-veridian hover:text-veridian"
                >
                  <Icon className="h-3.5 w-3.5" strokeWidth={1.5} />
                </a>
              ))}
            </div>
          </div>

          {/* Col 2 — Shop */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-[0.7rem] tracking-[0.14em] uppercase text-footer-muted">
              Shop
            </h3>
            <ul className="flex flex-col gap-3">
              {SHOP_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3 — Information */}
          <div className="flex flex-col gap-5">
            <h3 className="font-sans text-[0.7rem] tracking-[0.14em] uppercase text-footer-muted">
              Information
            </h3>
            <ul className="flex flex-col gap-3">
              {INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="font-sans text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4 — Customer Service + Newsletter */}
          <div className="flex flex-col gap-8">
            <div className="flex flex-col gap-5">
              <h3 className="font-sans text-[0.7rem] tracking-[0.14em] uppercase text-footer-muted">
                Customer Service
              </h3>
              <ul className="flex flex-col gap-3">
                {SERVICE_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-sans text-sm text-footer-foreground/70 transition-colors hover:text-footer-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 border-t border-footer-border pt-8">
              <div>
                <h3 className="font-serif text-base font-medium text-footer-foreground">
                  Stay Informed
                </h3>
                <p className="mt-1 font-sans text-xs leading-relaxed text-footer-muted">
                  New arrivals, material notes, and restocks. No noise.
                </p>
              </div>

              {subscribed ? (
                <p className="font-sans text-xs text-veridian">
                  You are on the list. Thank you.
                </p>
              ) : (
                <form onSubmit={handleSubscribe} className="flex flex-col gap-2">
                  <Input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Your email address"
                    aria-label="Email address for newsletter"
                    className="h-9 rounded-none border-footer-border bg-transparent font-sans text-sm text-footer-foreground placeholder:text-footer-muted focus-visible:ring-veridian"
                  />
                  <Button
                    type="submit"
                    variant="outline"
                    className="h-9 w-full rounded-none border-veridian bg-transparent font-sans text-xs tracking-[0.1em] uppercase text-veridian hover:bg-veridian hover:text-veridian-foreground transition-colors gap-2"
                  >
                    Subscribe
                    <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                  </Button>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-footer-border">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-5 sm:flex-row md:px-8">
          <p className="font-sans text-xs text-footer-muted">
            &copy; {new Date().getFullYear()} Veridian Ltd. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            {['Privacy Policy', 'Terms of Use', 'Cookies'].map((label) => (
              <Link
                key={label}
                href={`/${label.toLowerCase().replace(/\s+/g, '-')}`}
                className="font-sans text-xs text-footer-muted transition-colors hover:text-footer-foreground"
              >
                {label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}
