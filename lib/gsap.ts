// ============================================================
// SCOOPZZ! — GSAP Central Config
// ============================================================

'use client'

import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin'
import { Observer } from 'gsap/Observer'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(
  useGSAP,
  ScrollTrigger,
  SplitText,
  ScrambleTextPlugin,
  DrawSVGPlugin,
  Observer
)

gsap.defaults({
  ease: 'power3.out',
  duration: 1,
  overwrite: 'auto',
})

// ScrollTrigger proxy/config is browser-only; guard against SSR
if (typeof window !== 'undefined') {
  ScrollTrigger.config({
    ignoreMobileResize: true,
    autoRefreshEvents: 'visibilitychange,DOMContentLoaded,load',
  })
}

// Ease presets shared across the site
export const EASE = {
  out: 'power3.out',
  inOut: 'power3.inOut',
  soft: 'power2.out',
  retro: 'back.out(1.6)',
  none: 'none',
}

// Duration presets
export const DUR = {
  fast: 0.4,
  base: 0.7,
  slow: 1.2,
  intro: 1.6,
}

// Shared "language of motion":
// - entrance: elements rise + fade, subtle stagger
// - everything transform/opacity only
export function rise(targets: gsap.TweenTarget, vars: gsap.TweenVars = {}) {
  return gsap.from(targets, {
    y: 36,
    autoAlpha: 0,
    duration: DUR.base,
    ease: EASE.out,
    ...vars,
  })
}

export function splitReveal(
  el: HTMLElement,
  vars: gsap.TweenVars = {},
  type: 'chars' | 'words' | 'lines' = 'words'
) {
  const split = SplitText.create(el, { type, linesClass: 'split-line' })
  gsap.from(split[type], {
    yPercent: 110,
    autoAlpha: 0,
    stagger: 0.035,
    duration: DUR.base,
    ease: EASE.out,
    ...vars,
  })
  return split
}

export { gsap, ScrollTrigger, SplitText, ScrambleTextPlugin, useGSAP }