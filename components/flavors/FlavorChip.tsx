'use client'

// ============================================================
// SCOOPZZ! — Flavor Chip
// ============================================================

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import { CATEGORY_COLORS } from '@/data/flavors'
import type { Flavor } from '@/types/product'

interface FlavorChipProps {
  flavor: Flavor
  isSoldOut?: boolean
  isSeasonal?: boolean
  size?: 'sm' | 'md' | 'lg'
  showCategory?: boolean
  className?: string
}

export default function FlavorChip({
  flavor,
  isSoldOut = false,
  isSeasonal = false,
  size = 'md',
  showCategory = false,
  className,
}: FlavorChipProps) {
  const color = CATEGORY_COLORS[flavor.category]
  const isLight = flavor.category === 'indulge-mode'

  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2',
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: isSoldOut ? 0.45 : 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'relative inline-flex items-center rounded-[99px] border font-nunito font-[700] select-none',
        sizeClasses[size],
        isSoldOut
          ? 'bg-[#F5F5F5] border-[#E0E0E0] text-[#AAAAAA] cursor-not-allowed'
          : 'bg-white border-[#E0E0E0] text-[#1A1A2E] cursor-default',
        className
      )}
    >
      {/* Color dot */}
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: isSoldOut ? '#CCCCCC' : color }}
      />

      {/* Name */}
      <span className={cn(isSoldOut && 'line-through decoration-[#AAAAAA]')}>
        {flavor.name}
      </span>

      {/* Category label (optional) */}
      {showCategory && !isSoldOut && (
        <span
          className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] ml-0.5"
          style={{
            backgroundColor: `${color}22`,
            color: isLight ? '#1A1A2E' : color,
          }}
        >
          {flavor.category.replace('-', ' ')}
        </span>
      )}

      {/* Seasonal badge */}
      {isSeasonal && !isSoldOut && (
        <span className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] bg-[#FF8C42]/15 text-[#FF8C42] ml-0.5">
          Seasonal
        </span>
      )}

      {/* Sold out label */}
      {isSoldOut && (
        <span className="font-nunito font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[3px] bg-[#E0E0E0] text-[#AAAAAA]">
          Sold Out
        </span>
      )}
    </motion.div>
  )
}
