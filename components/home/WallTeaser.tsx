'use client'

// ============================================================
// SCOOPZZ! — Wall Teaser (polaroid sticker tiles)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight, Instagram } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'

const TILES = [
  { top: '#F2612F', mid: '#E8557E', bottom: '#B9C849', cap: '#F7F2E9', rot: 'rotate-[-3deg]' },
  { top: '#E8557E', mid: '#E7C44D', bottom: '#F2612F', cap: '#D6472B', rot: 'rotate-[2.5deg]' },
  { top: '#B9C849', mid: '#F2612F', bottom: '#E8557E', cap: '#F7F2E9', rot: 'rotate-[-2deg]' },
  { top: '#E7C44D', mid: '#B9C849', bottom: '#E8557E', cap: '#D6472B', rot: 'rotate-[3deg]' },
]

function ConeTile({ c }: { c: (typeof TILES)[number] }) {
  return (
    <div className={`relative aspect-[3/4] rounded-[10px] bg-[#3A342C] flex items-center justify-center overflow-hidden ${c.rot}`}>
      <div className="w-20 h-24 sm:w-24 sm:h-28">
        <svg viewBox="0 0 80 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 62 L40 96 L60 62 Z" fill="#E7C44D" stroke="#191512" strokeWidth="2.5" strokeLinejoin="round" />
          <path d="M40 100 L50 100 M40 100 L40 90 M46 96 L54 90" stroke="#191512" strokeWidth="1.5" opacity="0.5" />
          <path d="M16 58 C14 50 22 44 32 43 C36 42 44 42 40 62 Z" fill={c.bottom} />
          <path d="M14 42 C12 34 20 28 30 27 C34 26 42 26 40 46 Z" fill={c.mid} />
          <path d="M12 26 C10 18 18 12 28 11 C32 10 40 10 40 30 Z" fill={c.top} />
          <circle cx="40" cy="7" r="4" fill={c.cap} />
        </svg>
      </div>
    </div>
  )
}

export default function WallTeaser() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Polaroids scatter in
      gsap.fromTo(
        q('.wall-tile'),
        { autoAlpha: 0, scale: 0.5, rotate: () => gsap.utils.random(-20, 20), y: 70 },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          y: 0,
          duration: 0.65,
          ease: 'back.out(1.5)',
          stagger: 0.1,
          scrollTrigger: { trigger: q('.wall-grid'), start: 'top 82%', once: true },
        }
      )

      gsap.fromTo(
        q('.wall-copy'),
        { autoAlpha: 0, y: 32 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } }
      )

      // Scrub parallax: tiles drift in opposite directions by row for depth
      gsap.utils.toArray<HTMLElement>('.wall-tile').forEach((tile, i) => {
        gsap.fromTo(
          tile,
          { yPercent: i % 2 === 0 ? 12 : -12 },
          {
            yPercent: i % 2 === 0 ? -12 : 12,
            ease: 'none',
            scrollTrigger: {
              trigger: tile,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      })
    },
    { scope: root }
  )

  return (
    <section ref={root} className="py-20 sm:py-24 bg-[#3A62B4] overflow-hidden" aria-labelledby="wall-heading">
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr] gap-12 items-center">
          {/* Left — copy */}
          <div className="wall-copy space-y-5">
            <span className="inline-block bg-[#E7C44D] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1.5deg]">
              KOMUNITAS
            </span>
            <h2
              id="wall-heading"
              className="font-display text-[56px] sm:text-[72px] text-[#EDE7DC] leading-[0.9]"
            >
              SCOOPZZ
              <br />
              WALL
            </h2>
            <p className="font-sans text-[#EDE7DC]/85 text-base leading-relaxed max-w-sm">
              Scoop asli, orang asli. Tag <strong className="text-[#E7C44D]">@scoopzz</strong> di
              Instagram dan tampil di wall kita.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link href="/wall" className="btn-ghost-light text-sm">
                Jelajahi Wall
                <ArrowRight size={14} />
              </Link>
              <a
                href="https://instagram.com/scoopzz"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary text-sm border-[#EDE7DC] text-[#EDE7DC] shadow-[4px_4px_0_#EDE7DC] hover:bg-[#EDE7DC] hover:text-[#191512]"
              >
                <Instagram size={14} />
                @scoopzz
              </a>
            </div>
          </div>

          {/* Right — polaroid grid */}
          <div className="wall-grid grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TILES.map((c, i) => (
              <div key={i} className={`wall-tile ${i % 2 === 1 ? 'sm:translate-y-5' : ''}`}>
                <div className="bg-[#F7F2E9] border-[3px] border-[#191512] rounded-[10px] p-2 shadow-[6px_6px_0_#191512]">
                  <ConeTile c={c} />
                  <p className="font-marker text-[10px] text-[#191512]/60 text-center mt-1.5 rotate-[-1deg]">
                    @scoopzz.id
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}