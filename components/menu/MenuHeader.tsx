'use client'

// ============================================================
// SCOOPZZ! — Menu Header (with scroll-away parallax)
// ============================================================

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

export default function MenuHeader() {
  const root = useRef<HTMLDivElement>(null)

  // Scroll-away parallax on the dark header
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      gsap.to(q('.menu-header-inner'), {
        y: -60,
        autoAlpha: 0.25,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.menu-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: root }
  )

  return (
    <div ref={root} className="menu-header bg-[#191512] pt-10 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="menu-header-inner max-w-7xl mx-auto will-change-transform">
        <p className="inline-block bg-[#F2612F] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
          Koleksi Lengkap
        </p>
        <h1 className="font-display text-[64px] sm:text-[80px] text-[#EDE7DC] leading-none">
          MENU KAMI
        </h1>
        <p className="font-sans text-white/75 text-sm mt-3 max-w-md">
          34 pilihan dalam 7 format penyajian. Filter, cari, langsung masuk keranjang —
          checkout online cuma hitungan detik.
        </p>
      </div>
    </div>
  )
}