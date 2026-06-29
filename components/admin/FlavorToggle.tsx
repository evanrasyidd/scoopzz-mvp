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
      'flex items-center gap-3 px-4 py-3 rounded-[10px] border transition-colors',
      !isAvailable
        ? 'bg-[#F8F8F8] border-[#EEEEEE] opacity-60'
        : isSoldOut
        ? 'bg-[#FFF5F5] border-[#FFE0E0]'
        : 'bg-white border-[#E0E0E0]'
    )}>
      {/* Color dot */}
      <div
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: isAvailable ? color : '#CCCCCC' }}
      />

      {/* Name + badges */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn(
            'font-nunito font-[700] text-sm',
            !isAvailable ? 'text-[#AAAAAA] line-through' : 'text-[#1A1A2E]'
          )}>
            {flavor.name}
          </span>
          <span
            className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px]"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {CATEGORY_NAMES[flavor.category]}
          </span>
          {isSeasonal && (
            <span className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] bg-[#FF8C42]/15 text-[#FF8C42]">
              Seasonal
            </span>
          )}
          {isSoldOut && isAvailable && (
            <span className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] bg-[#FFE0E0] text-[#FF4444]">
              Sold Out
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
              'font-nunito font-[800] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[5px] border transition-colors',
              isSoldOut
                ? 'bg-[#FF4444] border-[#FF4444] text-white'
                : 'bg-white border-[#E0E0E0] text-[#1A1A2E]/50 hover:border-[#FF4444] hover:text-[#FF4444]'
            )}
          >
            {isSoldOut ? 'Sold Out ✓' : 'Mark Sold Out'}
          </button>
        )}

        {/* Available toggle */}
        <button
          onClick={onToggleAvailable}
          className="flex items-center gap-1.5 focus:outline-none"
          aria-label={isAvailable ? 'Disable flavor' : 'Enable flavor'}
          role="switch"
          aria-checked={isAvailable}
        >
          <span className={cn(
            'font-nunito font-[700] text-xs transition-colors',
            isAvailable ? 'text-[#1A1A2E]/40' : 'text-[#1A1A2E]/25'
          )}>
            {isAvailable ? 'Active' : 'Off'}
          </span>
          {/* Toggle pill */}
          <motion.div
            className={cn(
              'w-10 h-5 rounded-full relative transition-colors',
              isAvailable ? 'bg-[#3DFFC0]' : 'bg-[#E0E0E0]'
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
