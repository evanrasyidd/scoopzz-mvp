// ============================================================
// SCOOPZZ! — Wall Page
// ============================================================

import type { Metadata } from 'next'
import { Instagram } from 'lucide-react'
import PhotoGrid from '@/components/wall/PhotoGrid'

export const metadata: Metadata = {
  title: 'SCOOPZZ Wall',
  description: 'Real people, real scoops. See what the community is eating.',
}

export default function WallPage() {
  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <div className="bg-[#FF3EA5] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/60 mb-2">
                Community
              </p>
              <h1 className="font-display text-[60px] sm:text-[76px] text-[#FFE135] leading-none">
                SCOOPZZ
                <br />
                WALL
              </h1>
              <p className="font-nunito text-white/70 text-sm mt-3 max-w-md">
                Real scoops, real people. Tag <strong className="text-white">@scoopzz</strong> to
                get featured on the wall.
              </p>
            </div>

            <a
              href="https://instagram.com/scoopzz"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-end flex items-center gap-2 font-nunito font-[800] text-sm px-5 py-2.5 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors"
            >
              <Instagram size={15} />
              @scoopzz
            </a>
          </div>
        </div>
      </div>

      {/* Tag prompt band */}
      <div className="bg-[#1A1A2E] py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <span className="font-nunito font-[700] text-xs text-white/40 uppercase tracking-widest">
            Want to be featured?
          </span>
          <span className="font-nunito font-[800] text-xs text-[#3DFFC0]">
            Tag @scoopzz + #scoopzz on your post →
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        <PhotoGrid />
      </div>
    </div>
  )
}
