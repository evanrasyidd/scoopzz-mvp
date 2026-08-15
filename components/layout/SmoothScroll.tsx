// ============================================================
// SCOOPZZ! — Lenis Smooth Scroll Provider
// ============================================================

'use client'

import { useEffect, useState } from 'react'
import Lenis from 'lenis'
import { gsap, ScrollTrigger } from '@/lib/gsap'

export default function SmoothScroll({
  children,
}: {
  children: React.ReactNode
}) {
  const [lenis, setLenis] = useState<Lenis | null>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    if (prefersReduced) return

    const instance = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    setLenis(instance)

    // Sync Lenis with GSAP ScrollTrigger
    instance.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      instance.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      instance.destroy()
      gsap.ticker.lagSmoothing(500)
    }
  }, [])

  // Keep body scroll lock state in sync with Lenis
  useEffect(() => {
    if (!lenis) return
    document.documentElement.classList.add('lenis')
  }, [lenis])

  return <>{children}</>
}