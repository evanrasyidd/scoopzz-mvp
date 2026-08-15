// ============================================================
// SCOOPZZ! — About Page
// ============================================================

import type { Metadata } from 'next'
import AboutHeader     from '@/components/about/AboutHeader'
import BrandStory      from '@/components/about/BrandStory'
import ScoopySpotlight from '@/components/about/ScoopySpotlight'
import LocationInfo    from '@/components/about/LocationInfo'

export const metadata: Metadata = {
  title: 'Tentang',
  description: 'Cerita di balik SCOOPZZ! — es krim berani dari Depok.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Page header */}
      <AboutHeader />

      {/* Sections */}
      <BrandStory />
      <ScoopySpotlight />
      <LocationInfo />
    </div>
  )
}
