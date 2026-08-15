'use client'

// ============================================================
// SCOOPZZ! — Flavor Board Page
// ============================================================

import { useFlavorsStore } from '@/stores/flavors.store'
import FlavorBoardHeader from '@/components/flavors/FlavorBoardHeader'
import SeasonalSpotlight from '@/components/flavors/SeasonalSpotlight'
import FlavorGrid from '@/components/flavors/FlavorGrid'
import { FLAVORS } from '@/data/flavors'
import EmptyState from '@/components/shared/EmptyState'

export default function FlavorsPage() {
  const available = useFlavorsStore((s) => s.available)
  const soldOut   = useFlavorsStore((s) => s.soldOut)
  const seasonal  = useFlavorsStore((s) => s.seasonal)

  const seasonalFlavors = FLAVORS.filter((f) => seasonal.includes(f.id))

  const totalAvailable = available.length
  const totalSoldOut   = soldOut.length

  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Header */}
      <FlavorBoardHeader
        totalAvailable={totalAvailable}
        totalSoldOut={totalSoldOut}
      />

      {/* Seasonal spotlight — only shown if seasonal flavors exist */}
      <SeasonalSpotlight flavors={seasonalFlavors} />

      {/* Main flavor grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {totalAvailable === 0 ? (
          <EmptyState
            title="Papan rasa lagi diperbarui"
            description="Kita lagi restok dan muter-muter papan rasa. Cek lagi nanti, atau follow @scoopzz buat update."
            action={{ label: 'Lihat Menu', href: '/menu' }}
          />
        ) : (
          <FlavorGrid
            available={available}
            soldOut={soldOut}
            seasonal={seasonal}
          />
        )}
      </div>
    </div>
  )
}
