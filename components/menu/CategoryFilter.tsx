'use client'

// ============================================================
// SCOOPZZ! — Category Filter
// ============================================================

import { motion } from 'framer-motion'
import { CATEGORY_COLORS, CATEGORY_NAMES, CATEGORIES } from '@/data/flavors'
import { cn } from '@/lib/utils'
import type { CategoryId } from '@/types/product'

interface CategoryFilterProps {
  selected: CategoryId | 'all'
  onChange: (value: CategoryId | 'all') => void
  counts?: Partial<Record<CategoryId | 'all', number>>
}

export default function CategoryFilter({
  selected,
  onChange,
  counts,
}: CategoryFilterProps) {
  const all: Array<{ id: CategoryId | 'all'; label: string; color?: string }> = [
    { id: 'all', label: 'All' },
    ...CATEGORIES.map((id) => ({
      id,
      label: CATEGORY_NAMES[id],
      color: CATEGORY_COLORS[id],
    })),
  ]

  return (
    <div
      className="scroll-x flex items-center gap-2 pb-1"
      role="group"
      aria-label="Filter by category"
    >
      {all.map((cat) => {
        const isActive = selected === cat.id
        const count = counts?.[cat.id]

        return (
          <motion.button
            key={cat.id}
            onClick={() => onChange(cat.id)}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'relative flex-shrink-0 flex items-center gap-1.5',
              'font-nunito font-[800] text-xs px-3.5 py-2 rounded-[99px]',
              'border transition-colors duration-150 whitespace-nowrap',
              isActive
                ? 'border-transparent text-white'
                : 'border-[#E0E0E0] bg-white text-[#1A1A2E]/60 hover:border-[#FF3EA5] hover:text-[#FF3EA5]'
            )}
            style={
              isActive
                ? {
                    backgroundColor: cat.color ?? '#FF3EA5',
                    borderColor: cat.color ?? '#FF3EA5',
                    color:
                      cat.id === 'indulge-mode' ? '#1A1A2E' : '#ffffff',
                  }
                : undefined
            }
            aria-pressed={isActive}
          >
            {/* Dot indicator */}
            {cat.color && !isActive && (
              <span
                className="w-2 h-2 rounded-full flex-shrink-0"
                style={{ backgroundColor: cat.color }}
              />
            )}

            {cat.label}

            {/* Count badge */}
            {count !== undefined && (
              <span
                className={cn(
                  'font-nunito font-[800] text-[9px] px-1.5 py-0.5 rounded-full leading-none',
                  isActive
                    ? 'bg-black/15 text-white'
                    : 'bg-[#F0F0F0] text-[#1A1A2E]/50'
                )}
              >
                {count}
              </span>
            )}
          </motion.button>
        )
      })}
    </div>
  )
}
