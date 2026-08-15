'use client'

// ============================================================
// SCOOPZZ! — Flavor Toggle Row
// ============================================================

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CATEGORY_COLORS, CATEGORY_NAMES } from '@/data/flavors'
import type { Flavor } from '@/types/product'

interface FlavorToggleProps {
  flavor: Flavor
  isAvailable: boolean
  isSoldOut: boolean
  isSeasonal: boolean
  onToggleAvailable: () => void
  onToggleSoldOut: () => void
}

export default function FlavorToggle({
  flavor,
  isAvailable,
  isSoldOut,
  isSeasonal,
  onToggleAvailable,
  onToggleSoldOut,
}: FlavorToggleProps) {
  const color = CATEGORY_COLORS[flavor.category]

  return (
    <div className={cn(
      'flex items-center gap-3 px-4 py-3 rounded-[14px] border transition-colors',
      !isAvailable
        ? 'bg-[#EDE7DC] border-[#EDE4D2] opacity-60'
        : isSoldOut
        ? 'bg-[#FBE7E4] border-[#F0D2CD]'
        : 'bg-white border-[#D4C9B5]'
    )}>
      {/* Color dot */}
      <div
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: isAvailable ? color : '#C9BCA4' }}
      />

      {/* Name + badges */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn(
            'font-sans font-[700] text-sm',
            !isAvailable ? 'text-[#A8977E] line-through' : 'text-[#191512]'
          )}>
            {flavor.name}
          </span>
          <span
            className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px]"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {CATEGORY_NAMES[flavor.category]}
          </span>
          {isSeasonal && (
            <span className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px] bg-[#C4783C]/15 text-[#C4783C]">
              Musiman
            </span>
          )}
          {isSoldOut && isAvailable && (
            <span className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px] bg-[#F0D2CD] text-[#D6472B]">
              Habis
            </span>
          )}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Sold out toggle (only when available) */}
        {isAvailable && (
          <button
            onClick={onToggleSoldOut}
            className={cn(
              'font-sans font-[800] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[10px] border transition-colors',
              isSoldOut
                ? 'bg-[#D6472B] border-[#D6472B] text-white'
                : 'bg-white border-[#D4C9B5] text-[#191512]/75 hover:border-[#D6472B] hover:text-[#D6472B]'
            )}
          >
            {isSoldOut ? 'Habis ✓' : 'Tandai Habis'}
          </button>
        )}

        {/* Available toggle */}
        <button
          onClick={onToggleAvailable}
          className="flex items-center gap-1.5 focus:outline-none"
          aria-label={isAvailable ? 'Nonaktifkan rasa' : 'Aktifkan rasa'}
          role="switch"
          aria-checked={isAvailable}
        >
          <span className={cn(
            'font-sans font-[700] text-xs transition-colors',
            isAvailable ? 'text-[#191512]/70' : 'text-[#191512]/45'
          )}>
            {isAvailable ? 'Aktif' : 'Mati'}
          </span>
          {/* Toggle pill */}
          <motion.div
            className={cn(
              'w-10 h-5 rounded-full relative transition-colors',
              isAvailable ? 'bg-[#B9C849]' : 'bg-[#D4C9B5]'
            )}
          >
            <motion.div
              animate={{ x: isAvailable ? 20 : 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 30 }}
              className="absolute top-0.5 w-4 h-4 rounded-full bg-white shadow-sm"
            />
          </motion.div>
        </button>
      </div>
    </div>
  )
}
