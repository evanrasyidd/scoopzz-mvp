'use client'

// ============================================================
// SCOOPZZ! — Flavor Board Header
// ============================================================

import { useMemo, useRef } from 'react'
import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'

const MOOD_COPIES = [
  "Vibe hari ini: chaos yang enak",
  "Rasa baru, ketagihan baru.",
  "Rasa favorit kamu yang berikutnya ada di daftar ini.",
  "Peringatan: bisa bikin nafsu makan ngikut.",
  "Kita lagi sibuk. Freezer juga.",
  "Makan dulu, nyesel belakangan.",
  "Sebagian hari emang butuh triple scoop.",
  "Pilihan berani doang.",
]

function getMoodCopy(): string {
  // Deterministic based on day so it's consistent during SSR/hydration
  const dayOfYear = Math.floor(
    (Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000
  )
  return MOOD_COPIES[dayOfYear % MOOD_COPIES.length]
}

function formatBoardDate(): string {
  return new Date().toLocaleDateString('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

interface FlavorBoardHeaderProps {
  totalAvailable: number
  totalSoldOut: number
}

export default function FlavorBoardHeader({
  totalAvailable,
  totalSoldOut,
}: FlavorBoardHeaderProps) {
  const moodCopy = useMemo(() => getMoodCopy(), [])
  const dateLabel = useMemo(() => formatBoardDate(), [])
  const root = useRef<HTMLDivElement>(null)

  // Scroll-away parallax: dot grid + content drift at different rates
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      gsap.to(q('.fbf-dots'), {
        yPercent: 40,
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to(q('.fbf-inner'), {
        y: -50,
        autoAlpha: 0.3,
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

  return (
    <div ref={root} className="relative bg-[#191512] pt-10 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden">
      {/* Decorative dot grid */}
      <div
        className="fbf-dots absolute inset-0 opacity-[0.04] pointer-events-none will-change-transform"
        style={{
          backgroundImage: 'radial-gradient(#EDE7DC 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="fbf-inner max-w-7xl mx-auto relative will-change-transform">
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {/* Updated badge */}
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 font-mono font-[700] text-[11px] tracking-widest bg-[#B9C849] text-[#191512] px-3 py-1.5 rounded-[8px] rotate-[-1deg]"
          >
            <RefreshCw size={10} strokeWidth={3} />
            Diupdate Hari Ini
          </motion.span>

          {/* Date */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-sans text-xs text-white/40"
          >
            {dateLabel}
          </motion.span>
        </div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-[64px] sm:text-[80px] text-[#EDE7DC] leading-none mb-4"
        >
          FLAVOR
          <br />
          <span className="text-[#F2612F]">BOARD</span>
        </motion.h1>

        {/* Mood copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="font-marker text-white/60 text-base rotate-[-1deg] mb-6"
        >
          "{moodCopy}"
        </motion.p>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex flex-wrap gap-4"
        >
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#B9C849]" />
            <span className="font-sans font-[700] text-sm text-white/70">
              <strong className="text-white">{totalAvailable}</strong> rasa tersedia
            </span>
          </div>
          {totalSoldOut > 0 && (
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#D4C9B5]" />
              <span className="font-sans font-[700] text-sm text-white/50">
                <strong className="text-white/60">{totalSoldOut}</strong> habis
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
