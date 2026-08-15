'use client'

// ============================================================
// SCOOPZZ! — How It Works (pinned horizontal glide)
// ============================================================

import { useRef } from 'react'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap'

const STEPS = [
  {
    num: '01',
    kicker: 'PILIH FORMAT',
    title: 'Cup. Cone. Sundae.',
    desc: 'Milkshake, float, affogato, atau ice cream sandwich — tinggal pilih mau disajikan gimana.',
    color: '#F2612F',
  },
  {
    num: '02',
    kicker: 'RACIK SCOOP KAMU',
    title: '1, 2, atau 3 scoop.',
    desc: 'Campur bebas dari 5 kategori — classic, fruity, indulgent, weird, atau seasonal. Tanpa aturan.',
    color: '#B9C849',
  },
  {
    num: '03',
    kicker: 'CHECKOUT',
    title: 'Bayar, selesai.',
    desc: 'QRIS, transfer, atau cash. Konfirmasi otomatis, langsung dapat struk. Gampang banget.',
    color: '#3A62B4',
  },
]

export default function HowItWorks() {
  const root = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced) return

      const track = trackRef.current
      const section = root.current
      if (!track || !section) return

      const getDistance = () => track.scrollWidth - window.innerWidth + 60

      const tween = gsap.to(track, {
        x: () => -getDistance(),
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: () => `+=${getDistance()}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      })

      // Progress bar
      gsap.fromTo(
        '.hiw-bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: () => `+=${getDistance()}`,
            scrub: 1,
            invalidateOnRefresh: true,
          },
        }
      )

      // Step number counter that slides in on its own trigger
      gsap.utils.toArray<HTMLElement>('.hiw-panel').forEach((panel) => {
        gsap.fromTo(
          panel.querySelector('.hiw-num'),
          { autoAlpha: 0, x: 60, rotate: 6 },
          {
            autoAlpha: 1,
            x: 0,
            rotate: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: 'left 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
        gsap.fromTo(
          panel.querySelector('.hiw-inner'),
          { autoAlpha: 0, y: 40 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.6,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: panel,
              containerAnimation: tween,
              start: 'left 60%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })

      return () => {
        tween.scrollTrigger?.kill()
      }
    },
    { scope: root }
  )

  return (
    <section ref={root} className="relative bg-[#B9C849] overflow-hidden" aria-labelledby="how-heading">
      <div className="flex items-center min-h-[100svh]">
        <div ref={trackRef} className="flex items-stretch gap-8 sm:gap-12 pl-6 sm:pl-14 pr-6 sm:pr-14 will-change-transform">
          {/* Intro panel */}
          <div className="w-[80vw] sm:w-[520px] flex flex-col justify-center shrink-0">
            <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-4 w-fit">
              SUPER EASY
            </p>
            <h2 id="how-heading" className="font-display text-[56px] sm:text-[76px] leading-[0.9]">
              <span className="text-[#191512]">
                HOW TO
                <br />
              </span>
              <span className="text-outline">
                ORDER
              </span>
            </h2>
            <p className="font-sans text-[#191512]/80 text-base leading-relaxed max-w-sm mt-5">
              Tiga langkah antara kamu dan scoop yang sempurna. Geser — lebih cepat
              dari milih film di Netflix.
            </p>

            <div className="mt-8 h-1.5 w-48 bg-[#191512]/20 overflow-hidden">
              <div className="hiw-bar h-full w-full bg-[#191512] origin-left" />
            </div>
          </div>

          {/* Step panels */}
          {STEPS.map((step) => (
            <div key={step.num} className="hiw-panel w-[80vw] sm:w-[460px] shrink-0 flex flex-col justify-center">
              <div className="hiw-inner relative ticket p-0">
                {/* Colored ticket band */}
                <div
                  className="relative flex items-center justify-between px-6 py-4"
                  style={{ backgroundColor: step.color, borderBottom: '3px solid var(--ink)' }}
                >
                  <span className="font-sans font-[800] text-[11px] uppercase tracking-widest text-[#191512]">
                    {step.kicker}
                  </span>
                  <span className="hiw-num font-display text-[40px] leading-none text-[#191512]">
                    {step.num}
                  </span>
                </div>

                {/* Ticket body */}
                <div className="px-6 py-6">
                  <h3 className="font-display text-[30px] sm:text-[36px] text-[#191512] leading-[0.95]">
                    {step.title}
                  </h3>
                  <p className="font-sans text-sm text-[#191512]/75 leading-relaxed mt-3 max-w-sm">
                    {step.desc}
                  </p>

                  <div className="relative flex items-center justify-center gap-2 mt-6">
                    {[0, 1, 2].map((n) => (
                      <span
                        key={n}
                        className="w-1.5 h-1.5 rounded-full"
                        style={{ backgroundColor: step.color }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Final CTA panel */}
          <div className="w-[80vw] sm:w-[500px] shrink-0 flex items-center justify-center">
            <div className="text-center space-y-6">
              <span className="inline-block border-2 border-[#D6472B] text-[#D6472B] font-mono font-[700] text-xs tracking-widest px-3 py-1 rotate-[-3deg]">
                HUNGRY?
              </span>
              <p className="font-display text-[44px] sm:text-[56px] text-[#191512] leading-[0.9]">
                READY FOR
                <br />
                YOUR SCOOP?
              </p>
              <Link href="/builder" className="btn-primary text-sm px-8 py-3.5">
                Start Building Now
                <ArrowRight size={15} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}