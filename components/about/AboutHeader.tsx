'use client'

// ============================================================
// SCOOPZZ! — About Header (with scroll-away parallax)
// ============================================================

import { useRef } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

export default function AboutHeader() {
  const root = useRef<HTMLDivElement>(null)

  // Scroll-away parallax on the orange header
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      gsap.to(q('.about-header-inner'), {
        y: -50,
        autoAlpha: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.about-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to(q('.about-header-halftone'), {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.about-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: root }
  )

  return (
    <div ref={root} className="about-header bg-[#F2612F] py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div aria-hidden="true" className="about-header-halftone halftone absolute inset-0 opacity-20 will-change-transform" />
      <div className="about-header-inner relative max-w-7xl mx-auto will-change-transform">
        <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-3">
          SIAPA KITA
        </p>
        <h1 className="font-display text-[60px] sm:text-[76px] text-[#191512] leading-[0.9]">
          TENTANG
          <br />
          SCOOPZZ!
        </h1>
        <p className="font-sans text-[#191512]/85 text-sm mt-3 max-w-md">
          Rasa berani. Tanpa maaf. Es krim artisan dari Depok buat semua orang.
        </p>
      </div>
    </div>
  )
}