'use client'

// ============================================================
// SCOOPZZ! — Wall Header (with scroll-away parallax)
// ============================================================

import { useRef } from 'react'
import { Instagram } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'

export default function WallHeader() {
  const root = useRef<HTMLDivElement>(null)

  // Scroll-away parallax on the orange header
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      gsap.to(q('.wall-header-inner'), {
        y: -50,
        autoAlpha: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.wall-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: root }
  )

  return (
    <>
      <div ref={root} className="wall-header bg-[#F2612F] py-10 px-4 sm:px-6 lg:px-8">
        <div className="wall-header-inner max-w-7xl mx-auto will-change-transform">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <p className="inline-block bg-[#7A5AA8] text-[#EDE7DC] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
                Komunitas
              </p>
              <h1 className="font-display text-[60px] sm:text-[76px] text-[#E7C44D] leading-[0.9]">
                SCOOPZZ
                <br />
                WALL
              </h1>
              <p className="font-sans text-white/70 text-sm mt-3 max-w-md">
                Scoop asli, orang asli. Tag <strong className="text-white">@scoopzz</strong> biar
                tampil di wall.
              </p>
            </div>

            <a
              href="https://instagram.com/scoopzz"
              target="_blank"
              rel="noopener noreferrer"
              className="self-start sm:self-end flex items-center gap-2 font-sans font-[800] text-sm px-5 py-2.5 rounded-[10px] bg-[#191512] text-[#E7C44D] hover:bg-[#3A342C] transition-colors"
            >
              <Instagram size={15} />
              @scoopzz
            </a>
          </div>
        </div>
      </div>

      {/* Tag prompt band */}
      <div className="bg-[#191512] py-3 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
          <span className="font-sans font-[700] text-xs text-white/40 uppercase tracking-widest">
            Mau tampil di sini?
          </span>
          <span className="font-sans font-[800] text-xs text-[#B9C849]">
            Tag @scoopzz + #scoopzz di postingan kamu →
          </span>
        </div>
      </div>
    </>
  )
}