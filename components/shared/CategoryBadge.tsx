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

  // For electric lemon, use dark text for contrast
  const isLight = category === 'indulge-mode'

  return (
    <span
      className={cn(
        'inline-flex items-center font-nunito font-[800] rounded-[3px] uppercase tracking-wider',
        size === 'sm' && 'text-[10px] px-2 py-0.5',
        size === 'md' && 'text-[11px] px-2.5 py-1',
        className
      )}
      style={{
        backgroundColor: color,
        color: isLight ? '#1A1A2E' : '#ffffff',
      }}
    >
      {name}
    </span>
  )
}
