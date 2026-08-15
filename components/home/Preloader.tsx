'use client'

// ============================================================
// SCOOPZZ! — Preloader (counter → stamp slam → paper tear)
// ============================================================

import { useRef, useState } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'

export default function Preloader({ onDone }: { onDone?: () => void }) {
  const root = useRef<HTMLDivElement>(null)
  const [count, setCount] = useState(0)

  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      const obj = { val: 0 }

      const tl = gsap.timeline({
        defaults: { ease: 'power3.out' },
        onComplete: onDone,
      })

      // Count 0 → 100
      tl.to(obj, {
        val: 100,
        duration: 1.6,
        ease: 'power2.inOut',
        onUpdate: () => setCount(Math.round(obj.val)),
      })

      // SCOOPZZ! slams in, per char
      tl.fromTo(
        q('.pl-char'),
        { yPercent: 120, rotate: 8, autoAlpha: 0 },
        {
          yPercent: 0,
          rotate: 0,
          autoAlpha: 1,
          stagger: 0.06,
          duration: 0.6,
          ease: 'back.out(1.8)',
        },
        '-=0.8'
      )

      // Stamp appears
      tl.fromTo(
        q('.pl-stamp'),
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.35, ease: 'back.out(3)' },
        '-=0.3'
      )

      // Hold
      tl.to({}, { duration: 0.6 })

      // Tagline fades
      tl.to(q('.pl-center'), { autoAlpha: 0, y: -20, duration: 0.35, ease: 'power2.in' })

      // Paper tears upward with clip-path
      tl.fromTo(
        q('.pl-ripper'),
        { clipPath: 'inset(0 0 0% 0)' },
        {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.8,
          ease: 'power4.inOut',
        },
        '-=0.1'
      )
      tl.set(root.current, { display: 'none' })
    },
    { scope: root }
  )

  const letters = 'SCOOPZZ!'.split('')

  return (
    <div ref={root} className="fixed inset-0 z-[100] pointer-events-none" aria-hidden="true">
      {/* Tear curtain */}
      <div className="pl-ripper absolute inset-0 bg-[#191512]">
        {/* Counter — bottom right */}
        <div className="absolute bottom-6 right-6 font-mono text-[#EDE7DC]/80 text-4xl sm:text-5xl tabular-nums">
          {String(count).padStart(3, '0')}
        </div>

        {/* Small corner text */}
        <div className="absolute top-6 left-6 font-marker text-[#E7C44D] text-sm rotate-[-3deg]">
          es krim gak biasa
        </div>
        <div className="absolute top-6 right-6 font-marker text-[#B9C849] text-sm rotate-[2deg]">
          DEPOK · IND
        </div>

        {/* Center wordmark */}
        <div className="pl-center absolute inset-0 flex flex-col items-center justify-center">
          <h1 className="font-display text-[64px] sm:text-[110px] text-[#EDE7DC] leading-none tracking-tight">
            {letters.map((ch, i) => (
              <span key={i} className="pl-char inline-block">
                {ch}
              </span>
            ))}
          </h1>
          <div className="pl-stamp mt-4 flex items-center gap-3">
            <span className="inline-block bg-[#D6472B] text-[#EDE7DC] font-mono font-[700] text-xs tracking-widest px-3 py-1 rotate-[-4deg]">
              SMALL BATCH
            </span>
            <span className="inline-block border-2 border-[#E7C44D] text-[#E7C44D] font-mono font-[700] text-xs tracking-widest px-3 py-1 rotate-[3deg]">
              EST. 2022
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}