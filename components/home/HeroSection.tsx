'use client'

// ============================================================
// SCOOPZZ! — Hero Section (typography-driven)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { gsap, useGSAP, ScrambleTextPlugin } from '@/lib/gsap'
import MagneticButton from '@/components/shared/MagneticButton'

const WEIRD_WORDS = ['CORN + CHEESE', 'SALTED EGG', 'UBE COCONUT', 'PANDAN TOASTY']

export default function HeroSection() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Big wordmark slams in, char by char
      tl.fromTo(
        q('.hero-char'),
        { yPercent: 130, rotate: 6, autoAlpha: 0 },
        {
          yPercent: 0,
          rotate: 0,
          autoAlpha: 1,
          stagger: 0.045,
          duration: 0.7,
          ease: 'back.out(1.6)',
        }
      )
      // Sticker tags pop
      tl.fromTo(
        q('.hero-tag'),
        { scale: 0, rotate: -12, autoAlpha: 0 },
        {
          scale: 1,
          rotate: 0,
          autoAlpha: 1,
          stagger: 0.08,
          duration: 0.45,
          ease: 'back.out(2.5)',
        },
        '-=0.4'
      )
      // Sub copy
      tl.fromTo(
        q('.hero-sub'),
        { y: 20, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5 },
        '-=0.25'
      )
      // CTAs
      tl.fromTo(
        q('.hero-cta'),
        { y: 24, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.45 },
        '-=0.3'
      )
      // Corner sticker pops
      tl.fromTo(
        q('.hero-sticker'),
        { scale: 0, rotate: 0, autoAlpha: 0 },
        { scale: 1, rotate: 4, autoAlpha: 1, duration: 0.45, ease: 'back.out(2.2)' },
        '-=0.25'
      )
      // Background halftone word drifts up slow
      tl.fromTo(
        q('.hero-bgword'),
        { y: 60 },
        { y: -20, duration: 1.4, ease: 'power1.out' },
        '-=0.3'
      )
      // Scramble flavor word, cycling forever
      const el = q('.hero-scramble')[0] as HTMLElement | undefined
      if (el) {
        let i = 0
        const scrambleTl = gsap.timeline({ repeat: -1, repeatDelay: 1.4 })
        WEIRD_WORDS.forEach((_, idx) => {
          scrambleTl
            .to(el, {
              scrambleText: { text: WEIRD_WORDS[idx], chars: 'XO▲▪︎+%#', speed: 0.7 },
              duration: 0.8,
              ease: 'none',
            })
            .to({}, { duration: 1.4 })
        })
      }

      // ── Scroll-away: as user scrolls past, hero content drifts up + fades,
      //    background word parallaxes slower for depth ─────────────────
      gsap.to(q('.hero-inner'), {
        y: -90,
        autoAlpha: 0.2,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      gsap.to(q('.hero-bgword'), {
        y: 120,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })

      // Halftone patch drifts at a different rate (parallax layer)
      gsap.to(q('.hero-halftone'), {
        y: 60,
        rotate: 8,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: root }
  )

  const letters = "WE'RE NOT"
  const letters2 = 'BORING.'

  return (
    <section
      ref={root}
      className="relative min-h-[100svh] bg-[#E7C44D] flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background word */}
      <div
        aria-hidden="true"
        className="hero-bgword pointer-events-none absolute bottom-[-4vw] left-1/2 -translate-x-1/2 select-none whitespace-nowrap"
      >
        <span className="font-display text-[24vw] leading-none text-[#191512]/[0.04] tracking-tight">
          SCOOPZZ!
        </span>
      </div>

      {/* Halftone patch */}
      <div aria-hidden="true" className="hero-halftone halftone absolute top-16 right-8 w-40 h-40 rounded-full opacity-40" />

      <div className="hero-inner relative z-10 max-w-7xl mx-auto px-5 sm:px-6 lg:px-8 w-full py-20">
        {/* Tag row */}
        <div className="flex flex-wrap gap-2 mb-8">
          <span className="hero-tag inline-block bg-[#191512] text-[#EDE7DC] font-mono font-[700] text-[11px] tracking-widest px-3 py-1.5 rotate-[-2deg]">
            BATCH KECIL
          </span>
          <span className="hero-tag inline-block bg-[#F2612F] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1.5 rotate-[1.5deg]">
            BAHAN ASLI
          </span>
          <span className="hero-tag inline-block border-2 border-[#191512] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1.5 rotate-[-1deg]">
            DEPOK · SEJAK 2022
          </span>
        </div>

        {/* Headline */}
        <h1 className="font-display text-[16vw] sm:text-[11vw] lg:text-[120px] text-[#191512] leading-[0.9] tracking-tight">
          <span className="block overflow-hidden">
            {letters.split('').map((ch, i) => (
              <span key={i} aria-hidden="true" className="hero-char inline-block">
                {ch}
              </span>
            ))}
            <span className="inline-block w-4" aria-hidden="true" />
          </span>
          <span className="block overflow-hidden">
            {letters2.split('').map((ch, i) => (
              <span key={i} aria-hidden="true" className="hero-char inline-block text-[#D6472B]">
                {ch}
              </span>
            ))}
          </span>
        </h1>

        {/* Scrambled flavor word — marker style */}
        <div className="mt-6 flex items-center gap-3">
          <p className="font-marker text-lg sm:text-xl text-[#191512] rotate-[-1.5deg]">
            tapi rasa kita:
          </p>
          <p className="hero-scramble font-display text-[24px] sm:text-[34px] text-[#D6472B]">
            {WEIRD_WORDS[0]}
          </p>
        </div>

        {/* Sub copy */}
        <p className="hero-sub font-sans text-[#191512]/85 text-base sm:text-lg max-w-md leading-relaxed mt-4">
          Buah asli, butter yang beneran, dan rasa yang nggak bakal kamu temuin di
          tempat lain. Racik scoop impianmu — atau biarin kita, kami tau yang terbaik.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap gap-3 mt-7">
          <MagneticButton>
            <Link href="/builder" className="btn-primary text-sm">
              Racik Es Krim
              <ArrowRight size={15} />
            </Link>
          </MagneticButton>
          <MagneticButton>
            <Link href="/menu" className="btn-secondary text-sm">
              Lihat Menu
            </Link>
          </MagneticButton>
        </div>

        {/* Corner sticker */}
        <div className="hero-sticker absolute bottom-6 right-6 hidden sm:block rotate-[4deg] bg-[#E8557E] border-2 border-[#191512] px-4 py-2 shadow-[4px_4px_0_#191512]">
          <p className="font-marker text-sm text-[#191512]">bukan es krim biasa.</p>
        </div>
      </div>
    </section>
  )
}