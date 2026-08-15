// ============================================================
// SCOOPZZ! — Public Site Layout
// ============================================================

import Footer from '@/components/layout/Footer'
import FloatingActions from '@/components/layout/FloatingActions'
import SmoothScroll from '@/components/layout/SmoothScroll'

export default function SiteLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <SmoothScroll>
      <main>{children}</main>
      <Footer />
      <FloatingActions />
    </SmoothScroll>
  )
}