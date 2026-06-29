// ============================================================
// SCOOPZZ! — Menu Page
// ============================================================

import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import ProductGrid from '@/components/menu/ProductGrid'

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Browse all SCOOPZZ! ice cream flavors — Classic Hits, Fruity Fresh, Indulge Mode, Weird & Wild, and Seasonal.',
}

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Page header */}
      <div className="bg-[#1A1A2E] pt-10 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#FF3EA5] mb-2">
            What We've Got
          </p>
          <h1 className="font-display text-[64px] sm:text-[80px] text-[#FAFAFA] leading-none">
            OUR MENU
          </h1>
          <p className="font-nunito text-white/50 text-sm mt-3 max-w-md">
            34 options across 7 serving formats. Filter, search, and add to cart —
            then checkout online in seconds.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <ProductGrid />
      </div>
    </div>
  )
}
