'use client'

// ============================================================
// SCOOPZZ! — Category Badge
// ============================================================

import { cn } from '@/lib/utils'
import { CATEGORY_COLORS, CATEGORY_NAMES } from '@/data/flavors'
import type { CategoryId } from '@/types/product'

interface CategoryBadgeProps {
  category: CategoryId
  size?: 'sm' | 'md'
  className?: string
}

export default function CategoryBadge({
  category,
  size = 'sm',
  className,
}: CategoryBadgeProps) {
  const color = CATEGORY_COLORS[category]
  const name = CATEGORY_NAMES[category]

  // Light sticker colors need dark text for contrast
  const isLight = category === 'weird-wild'

  return (
    <span
      className={cn(
        'inline-flex items-center font-sans font-[800] rounded-[8px] uppercase tracking-wider',
        size === 'sm' && 'text-[10px] px-2 py-0.5',
        size === 'md' && 'text-[11px] px-2.5 py-1',
        className
      )}
      style={{
        backgroundColor: color,
        color: isLight ? '#191512' : '#F7F2E9',
      }}
    >
      {name}
    </span>
  )
}
