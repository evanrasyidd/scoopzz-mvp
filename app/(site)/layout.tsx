// ============================================================
// SCOOPZZ! — Public Site Layout
// ============================================================

import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <Navbar />
      <main className="min-h-[calc(100svh-64px)]">
        {children}
      </main>
      <Footer />
    </>
  )
}
