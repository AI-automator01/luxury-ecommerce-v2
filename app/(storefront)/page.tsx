import { Hero } from '@/components/hero'
import { FeaturedProducts } from '@/components/featured-products'

export default function Home() {
  const isSupabaseConfigured = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  )

  if (!isSupabaseConfigured) {
    console.warn('[v0] Supabase keys are missing from environment variables.')
  }

  return (
    <>
      <Hero />
      <FeaturedProducts />
    </>
  )
}
