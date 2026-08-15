'use client'

// ============================================================
// SCOOPZZ! — Flavor Board Teaser (chips thrown like stickers)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { useFlavorsStore } from '@/stores/flavors.store'
import { FLAVORS, CATEGORY_COLORS } from '@/data/flavors'
import { gsap, useGSAP } from '@/lib/gsap'
import type { CategoryId } from '@/types/product'

function FlavorChip({
  name,
  category,
}: {
  name: string
  category: CategoryId
}) {
  const color = CATEGORY_COLORS[category]

  return (
    <span
      className="fbt-chip inline-flex items-center gap-2 font-sans font-[800] text-sm px-4 py-2 rounded-[99px] border-2 border-[#191512] bg-[#F7F2E9] text-[#191512] whitespace-nowrap shadow-[3px_3px_0_#191512]"
      style={{ borderColor: color }}
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      {name}
    </span>
  )
}

export default function FlavorBoardTeaser() {
  const root = useRef<HTMLElement>(null)
  const available = useFlavorsStore((s) => s.available)

  const preview = FLAVORS.filter((f) => available.includes(f.id) && !f.isSeasonal).slice(0, 8)
  const total = available.length

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      // Chips flung in from random directions
      gsap.fromTo(
        q('.fbt-chip'),
        {
          autoAlpha: 0,
          scale: 0,
          rotate: () => gsap.utils.random(-40, 40),
          x: () => gsap.utils.random(-80, 80),
          y: () => gsap.utils.random(-40, 40),
        },
        {
          autoAlpha: 1,
          scale: 1,
          rotate: 0,
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'back.out(2)',
          stagger: 0.07,
          scrollTrigger: { trigger: q('.fbt-cloud'), start: 'top 85%', once: true },
        }
      )

      // Headline split reveal
      const splitChars = q('.fbt-word')
      gsap.fromTo(
        splitChars,
        { yPercent: 110 },
        {
          yPercent: 0,
          stagger: 0.04,
          duration: 0.6,
          ease: 'power4.out',
          scrollTrigger: { trigger: root.current, start: 'top 85%', once: true },
        }
      )

      gsap.fromTo(
        q('.fbt-copy'),
        { autoAlpha: 0, x: -24 },
        { autoAlpha: 1, x: 0, duration: 0.6, ease: 'power3.out', scrollTrigger: { trigger: root.current, start: 'top 85%', once: true } }
      )

      // Scrub parallax on chip cloud — drifts opposite to scroll for depth
      gsap.fromTo(
        q('.fbt-cloud'),
        { yPercent: 8 },
        {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: q('.fbt-cloud'),
            start: 'top bottom',
            end: 'bottom top',
            scrub: 1,
          },
        }
      )

      // Halftone tint drifts slowly (extra layer of parallax)
      gsap.fromTo(
        q('.fbt-halftone'),
        { yPercent: 20 },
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
    <section ref={root} className="relative py-20 sm:py-24 bg-[#191512] overflow-hidden" aria-labelledby="board-teaser-heading">
      {/* halftone tint */}
      <div aria-hidden="true" className="fbt-halftone halftone absolute inset-0 opacity-[0.07] will-change-transform" style={{ filter: 'invert(1)' }} />

      <div className="relative max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left — copy */}
          <div className="space-y-6">
            <span className="fbt-copy inline-block bg-[#E8557E] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[1.5deg]">
              DIUPDATE HARIAN
            </span>

            <h2
              id="board-teaser-heading"
              className="font-display text-[56px] sm:text-[72px] text-[#E7C44D] leading-[0.9]"
            >
              {'PAPAN'.split('').map((c, i) => (
                <span key={`t${i}`} className="fbt-word inline-block overflow-hidden align-top">
                  <span className="inline-block">{c}</span>
                </span>
              ))}
              <br />
              {'RASA HARI INI'.split('').map((c, i) => (
                <span key={`f${i}`} className="fbt-word inline-block overflow-hidden align-top text-[#F2612F]">
                  <span className="inline-block">{c}</span>
                </span>
              ))}
            </h2>

            <p className="fbt-copy font-sans text-[#EDE7DC]/70 text-base leading-relaxed max-w-sm">
              Sekarang lagi ada{' '}
              <strong className="text-[#EDE7DC]">{total} rasa</strong> — ganti tiap hari
              biar selalu ada yang baru buat dicoba.
            </p>

            <Link
              href="/flavors"
              className="fbt-copy inline-flex items-center gap-2 font-mono font-[700] text-sm px-5 py-2.5 border-2 border-[#B9C849] text-[#B9C849] hover:bg-[#B9C849] hover:text-[#191512] transition-colors group"
            >
              LIHAT PAPAN LENGKAP
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Right — chip cloud */}
          <div className="fbt-cloud flex flex-wrap gap-3">
            {preview.map((flavor) => (
              <FlavorChip key={flavor.id} name={flavor.name} category={flavor.category} />
            ))}
            {total > 8 && (
              <span className="inline-flex items-center font-sans font-[800] text-sm px-4 py-2 rounded-[99px] border-2 border-dashed border-[#EDE7DC]/30 text-[#EDE7DC]/50">
                +{total - 8} lainnya
              </span>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}