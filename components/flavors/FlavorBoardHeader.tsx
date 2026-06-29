'use client'

// ============================================================
// SCOOPZZ! — Flavor Board Header
// ============================================================

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'

const MOOD_COPIES = [
  "Today's vibe: chaotic good 🍦",
  "Fresh drops, new obsessions.",
  "Your next favorite flavor is on this list.",
  "Warning: may cause serious cravings.",
  "We've been busy. So has the freezer.",
  "Eat first, regret never.",
  "Some days call for triple scoops.",
  "Bold choices only.",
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

  return (
    <div className="bg-[#1A1A2E] pt-10 pb-14 px-4 sm:px-6 lg:px-8 overflow-hidden relative">
      {/* Decorative dot grid */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(#FAFAFA 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="max-w-7xl mx-auto relative">
        {/* Top row */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          {/* Updated badge */}
          <motion.span
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 font-nunito font-[800] text-[11px] uppercase tracking-widest bg-[#3DFFC0] text-[#1A1A2E] px-3 py-1.5 rounded-[3px]"
          >
            <RefreshCw size={10} strokeWidth={3} />
            Updated Today
          </motion.span>

          {/* Date */}
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="font-nunito text-xs text-white/40"
          >
            {dateLabel}
          </motion.span>
        </div>

        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.05 }}
          className="font-display text-[64px] sm:text-[80px] text-[#FAFAFA] leading-none mb-4"
        >
          FLAVOR
          <br />
          <span className="text-[#FF3EA5]">BOARD</span>
        </motion.h1>

        {/* Mood copy */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="font-nunito font-[700] text-white/60 text-base italic mb-6"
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
            <span className="w-2.5 h-2.5 rounded-full bg-[#3DFFC0]" />
            <span className="font-nunito font-[700] text-sm text-white/70">
              <strong className="text-white">{totalAvailable}</strong> flavors available
            </span>
          </div>
          {totalSoldOut > 0 && (
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E0E0E0]" />
              <span className="font-nunito font-[700] text-sm text-white/50">
                <strong className="text-white/60">{totalSoldOut}</strong> sold out
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  )
}
