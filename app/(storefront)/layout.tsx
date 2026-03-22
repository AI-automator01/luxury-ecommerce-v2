import { Header } from '@/components/header'
import { StoreFooter } from '@/components/store-footer'

export default function StorefrontLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <StoreFooter />
    </div>
  )
}
