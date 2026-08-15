'use client'

// ============================================================
// SCOOPZZ! — Custom Order Banner (sticker rows)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { Cake, Package, Tent, ArrowRight } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'

const CUSTOM_TYPES = [
  { icon: <Cake size={20} />, label: 'Ice Cream Cake', tag: 'KUE & PERAYAAN', color: '#E8557E' },
  { icon: <Package size={20} />, label: 'Scoop Box', tag: 'KUMPUL & PARTY', color: '#3A62B4' },
  { icon: <Tent size={20} />, label: 'Catering Booth', tag: 'NIKAH & KORPORAT', color: '#7A5AA8' },
]

export default function CustomOrderBanner() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Rows slide in from alternating sides with rotation
      gsap.fromTo(
        q('.cob-row'),
        { autoAlpha: 0, x: (i) => (i % 2 === 0 ? -60 : 60), rotate: (i) => (i % 2 === 0 ? -3 : 3) },
        {
          autoAlpha: 1,
          x: 0,
          rotate: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
        }
      )

      // Copy slides from left
      gsap.fromTo(
        q('.cob-copy'),
        { autoAlpha: 0, x: -40 },
        { autoAlpha: 1, x: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%', once: true } }
      )

      // Stamp pops
      gsap.fromTo(
        q('.cob-stamp'),
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: root.current, start: 'top 70%', once: true } }
      )

      // Scrub parallax: rows drift at slightly different speeds (staggered
      // fromTo keeps a subtle depth-of-field feel while scrolling)
      gsap.utils.toArray<HTMLElement>('.cob-row').forEach((row, i) => {
        gsap.fromTo(
          row,
          { yPercent: i % 2 === 0 ? 10 : -10 },
          {
            yPercent: i % 2 === 0 ? -10 : 10,
            ease: 'none',
            scrollTrigger: {
              trigger: row,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        )
      })

      // Halftone overlay drifts for depth
      gsap.fromTo(
        q('.cob-halftone'),
        { yPercent: 15 },
        {
          yPercent: -15,
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative py-20 sm:py-28 bg-[#F2612F] overflow-hidden" aria-labelledby="custom-banner-heading">
      {/* Halftone overlay */}
      <div aria-hidden="true" className="cob-halftone halftone absolute inset-0 opacity-20 will-change-transform" />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — text */}
          <div className="cob-copy space-y-5">
            <span className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[1.5deg]">
              MOMEN SPESIAL
            </span>

            <h2
              id="custom-banner-heading"
              className="font-display text-[56px] sm:text-[76px] text-[#191512] leading-[0.9]"
            >
              NGGEPLAN
              <br />
              ACARA
              <br />
              SPESIAL?
            </h2>

            <p className="font-sans text-[#191512]/70 text-base leading-relaxed max-w-md">
              Ice cream cake, scoop box buat acara, atau full catering booth untuk event kamu.
              Semua kita handle — tinggal isi form.
            </p>

            <div className="flex items-center gap-4">
              <Link href="/custom" className="btn-primary text-sm px-6 py-3 bg-[#191512] text-[#E7C44D]">
                Jelajahi Custom Order
                <ArrowRight size={15} />
              </Link>
              <span className="cob-stamp stamp rotate-[-6deg]">CUSTOM OK!</span>
            </div>
          </div>

          {/* Right — type rows */}
          <div className="flex flex-col gap-4">
            {CUSTOM_TYPES.map((type) => (
              <div
                key={type.label}
                className="cob-row flex items-center gap-4 bg-[#F7F2E9] border-[3px] border-[#191512] rounded-[12px] px-5 py-4 shadow-[6px_6px_0_#191512]"
              >
                <div className="p-2.5 rounded-[10px] text-[#191512]" style={{ backgroundColor: type.color }}>
                  {type.icon}
                </div>
                <div>
                  <p className="font-sans font-[800] text-base text-[#191512] leading-tight">
                    {type.label}
                  </p>
                  <p className="font-mono font-[700] text-[10px] tracking-widest text-[#191512]/70 mt-0.5">
                    {type.tag}
                  </p>
                </div>
                <span className="ml-auto font-mono font-[700] text-xs text-[#191512]/60 hidden sm:inline">
                  DARI Rp 180K
                </span>
              </div>
            ))}

            <p className="font-marker text-sm text-[#191512]/80 text-center mt-2 rotate-[-1deg]">
              isi formulir permintaan — gampang kok
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}