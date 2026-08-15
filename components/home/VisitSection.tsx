'use client'

// ============================================================
// SCOOPZZ! — Visit CTA Section
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { MapPin, Clock, ArrowRight } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import MagneticButton from '@/components/shared/MagneticButton'

export default function VisitSection() {
  const root = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Big word splits up
      gsap.fromTo(
        q('.visit-word'),
        { yPercent: 120 },
        {
          yPercent: 0,
          stagger: 0.06,
          duration: 0.7,
          ease: 'power4.out',
          scrollTrigger: { trigger: root.current, start: 'top 80%', once: true },
        }
      )

      gsap.fromTo(
        q('.visit-card'),
        { autoAlpha: 0, y: 40 },
        { autoAlpha: 1, y: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 80%', once: true } }
      )

      // Stamp slams
      gsap.fromTo(
        q('.visit-stamp'),
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.5, ease: 'back.out(3)', scrollTrigger: { trigger: root.current, start: 'top 75%', once: true } }
      )

      // Giant background word parallaxes slower than scroll for depth
      gsap.fromTo(
        q('.visit-bgword'),
        { yPercent: 30 },
        {
          yPercent: -20,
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
    <section
      ref={root}
      className="relative py-24 sm:py-32 bg-[#191512] overflow-hidden"
      aria-labelledby="visit-heading"
    >
      {/* Huge background word */}
      <div
        aria-hidden="true"
        className="visit-bgword pointer-events-none absolute -top-6 left-0 right-0 text-center select-none will-change-transform"
      >
        <span className="font-display text-[24vw] leading-none text-[#EDE7DC]/[0.04] tracking-tight">
          SCOOPZZ!
        </span>
      </div>

      {/* Grain */}
      <div aria-hidden="true" className="grain absolute inset-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 text-center">
        <div className="space-y-7 max-w-2xl mx-auto">
          <span className="visit-stamp inline-block bg-[#D6472B] text-[#EDE7DC] font-mono font-[700] text-xs tracking-widest px-4 py-1.5 rotate-[-3deg]">
            VISIT US · DEPOK
          </span>

          <h2
            id="visit-heading"
            className="font-display text-[60px] sm:text-[88px] text-[#E7C44D] leading-[0.9]"
          >
            {'CRAVING A'.split('').map((c, i) => (
              <span key={`c${i}`} className="visit-word inline-block overflow-hidden align-top">
                <span className="inline-block">{c}</span>
              </span>
            ))}
            <br />
            {'SCOOP?'.split('').map((c, i) => (
              <span key={`s${i}`} className="visit-word inline-block overflow-hidden align-top text-[#F2612F]">
                <span className="inline-block">{c}</span>
              </span>
            ))}
          </h2>

          <div className="visit-card">
            <p className="font-sans text-[#EDE7DC]/65 text-base sm:text-lg leading-relaxed max-w-md mx-auto">
              Mampir ke gerai atau pesan online dan ambil sendiri. Mau gimana pun,
              scoop kamu udah siap nungguin.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-5">
              <div className="flex items-center gap-2.5 text-[#EDE7DC]/70">
                <MapPin size={15} className="text-[#B9C849]" />
                <span className="font-sans text-sm">Jl. Rasa Enak No. 7, Depok</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#EDE7DC]/70">
                <Clock size={15} className="text-[#B9C849]" />
                <span className="font-sans text-sm">Buka tiap hari · 11.00 – 22.00</span>
              </div>
            </div>

            <div className="flex flex-wrap justify-center gap-3 pt-7">
              <MagneticButton>
                <Link href="/builder" className="btn-primary text-sm px-8 py-3.5">
                  Order Online
                  <ArrowRight size={15} />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link href="/about" className="btn-ghost-light text-sm px-8 py-3.5">
                  Cari Tau Lebih
                </Link>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}