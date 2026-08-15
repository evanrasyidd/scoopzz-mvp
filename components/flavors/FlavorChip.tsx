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
        'relative inline-flex items-center rounded-[99px] border font-sans font-[700] select-none',
        sizeClasses[size],
        isSoldOut
          ? 'bg-[#EDE7DC] border-[#D4C9B5] text-[#A8977E] cursor-not-allowed'
          : 'bg-white border-[#D4C9B5] text-[#191512] cursor-default',
        className
      )}
    >
      {/* Color dot */}
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: isSoldOut ? '#C9BCA4' : color }}
      />

      {/* Name */}
      <span className={cn(isSoldOut && 'line-through decoration-[#A8977E]')}>
        {flavor.name}
      </span>

      {/* Category label (optional) */}
      {showCategory && !isSoldOut && (
        <span
          className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px] ml-0.5"
          style={{
            backgroundColor: `${color}22`,
            color: isLight ? '#191512' : color,
          }}
        >
          {flavor.category.replace('-', ' ')}
        </span>
      )}

      {/* Seasonal badge */}
      {isSeasonal && !isSoldOut && (
        <span className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px] bg-[#C4783C]/15 text-[#C4783C] ml-0.5">
          Musiman
        </span>
      )}

      {/* Sold out label */}
      {isSoldOut && (
        <span className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px] bg-[#D4C9B5] text-[#A8977E]">
          Habis
        </span>
      )}
    </motion.div>
  )
}
