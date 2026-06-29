// ============================================================
// SCOOPZZ! — About Page
// ============================================================

import type { Metadata } from 'next'
import BrandStory      from '@/components/about/BrandStory'
import ScoopySpotlight from '@/components/about/ScoopySpotlight'
import LocationInfo    from '@/components/about/LocationInfo'

export const metadata: Metadata = {
  title: 'About',
  description: 'The story behind SCOOPZZ! — bold ice cream from Depok.',
}

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Page header */}
      <div className="bg-[#FF3EA5] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/60 mb-2">
            Who We Are
          </p>
          <h1 className="font-display text-[60px] sm:text-[76px] text-[#FFE135] leading-none">
            ABOUT
            <br />
            SCOOPZZ!
          </h1>
          <p className="font-nunito text-white/70 text-sm mt-3 max-w-md">
            Bold flavors. Zero apologies. Artisan ice cream dari Depok buat semua orang.
          </p>
        </div>
      </div>

      {/* Sections */}
      <BrandStory />
      <ScoopySpotlight />
      <LocationInfo />
    </div>
  )
}
