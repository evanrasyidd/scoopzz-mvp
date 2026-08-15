// ============================================================
// SCOOPZZ! — Menu Page
// ============================================================

import type { Metadata } from 'next'
import { motion } from 'framer-motion'
import MenuHeader from '@/components/menu/MenuHeader'
import ProductGrid from '@/components/menu/ProductGrid'

export const metadata: Metadata = {
  title: 'Menu',
  description:
    'Jelajahi semua rasa es krim SCOOPZZ! — Classic Hits, Fruity Fresh, Indulge Mode, Weird & Wild, dan Seasonal.',
}

export default function MenuPage() {
  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Page header */}
      <MenuHeader />

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-16">
        <ProductGrid />
      </div>
    </div>
  )
}
