// ============================================================
// SCOOPZZ! — Wall Page
// ============================================================

import type { Metadata } from 'next'
import WallHeader from '@/components/wall/WallHeader'
import PhotoGrid from '@/components/wall/PhotoGrid'

export const metadata: Metadata = {
  title: 'SCOOPZZ Wall',
  description: 'Orang asli, scoop asli. Lihat apa yang lagi dimakan komunitas.',
}

export default function WallPage() {
  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Header */}
      <WallHeader />

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <PhotoGrid />
      </div>
    </div>
  )
}
