import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

export function Hero() {
  return (
    <section
      aria-label="2026 Collection — hero"
      className="relative w-full overflow-hidden bg-background"
    >
      {/* Split-screen grid: text left, image right on lg+ */}
      <div className="mx-auto grid max-w-screen-2xl grid-cols-1 lg:grid-cols-2 min-h-[88vh]">

        {/* ── Left panel — text ──────────────────────────────── */}
        <div className="relative flex flex-col justify-center px-8 py-20 sm:px-14 lg:px-20 lg:py-28 order-2 lg:order-1">
          {/* Subtle top rule */}
          <div className="mb-10 h-px w-12 bg-foreground/20" aria-hidden="true" />

          {/* Eyebrow */}
          <p className="mb-5 font-sans text-[0.7rem] tracking-[0.18em] uppercase text-muted-foreground">
            Spring — Summer 2026
          </p>

          {/* Headline */}
          <h1 className="font-serif text-[2.6rem] font-semibold leading-[1.12] tracking-tight text-foreground text-balance sm:text-5xl lg:text-[3.4rem]">
            Objects Made<br />
            to Last
          </h1>

          {/* Glassmorphism description card */}
          <div className="mt-8 max-w-sm rounded-sm border border-border/40 bg-background/60 backdrop-blur-md p-5">
            <p className="font-sans text-sm leading-relaxed text-muted-foreground">
              A considered selection of homeware and textiles. Each piece sourced for material honesty — natural fibres, fired ceramics, and sustainably harvested timber.
            </p>
          </div>

          {/* CTA row */}
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/collections"
              className="inline-flex items-center gap-2.5 bg-[#006341] px-7 py-3.5 font-sans text-xs tracking-[0.1em] uppercase text-white transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#006341]"
            >
              Shop the Collection
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
            </Link>
            <Link
              href="/materials"
              className="inline-flex items-center gap-2 font-sans text-xs tracking-[0.1em] uppercase text-foreground/60 underline-offset-4 hover:text-foreground hover:underline transition-colors"
            >
              Our Materials
            </Link>
          </div>

          {/* Stats strip */}
          <div className="mt-16 flex gap-10 border-t border-border/30 pt-8">
            {[
              { value: '100%', label: 'Natural fibres' },
              { value: '12', label: 'Countries sourced' },
              { value: '30-day', label: 'Free returns' },
            ].map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-lg font-semibold text-foreground">{stat.value}</p>
                <p className="mt-0.5 font-sans text-[0.7rem] tracking-[0.1em] uppercase text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Right panel — image ─────────────────────────────── */}
        <div className="relative h-72 lg:h-auto order-1 lg:order-2">
          <Image
            src="/images/hero-bg.jpg"
            alt="Linen fabric, ceramic vessel and dried botanicals on warm marble — 2026 collection still life"
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover object-center"
          />
          {/* Subtle left-edge fade to blend with text panel on large screens */}
          <div
            aria-hidden="true"
            className="absolute inset-y-0 left-0 hidden w-24 bg-gradient-to-r from-background to-transparent lg:block"
          />
        </div>

      </div>
    </section>
  )
}
