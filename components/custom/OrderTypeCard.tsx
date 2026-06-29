'use client'

// ============================================================
// SCOOPZZ! — Order Type Card
// ============================================================

import { motion } from 'framer-motion'
import { Calendar, Package, Tent, Cake, ChevronRight } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import type { CustomOrderType } from '@/types/product'

const TYPE_ICONS: Record<string, React.ReactNode> = {
  'ice-cream-cake': <Cake size={28} />,
  'scoop-box':      <Package size={28} />,
  'catering-booth': <Tent size={28} />,
}

const TYPE_COLORS: Record<string, string> = {
  'ice-cream-cake': '#FF3EA5',
  'scoop-box':      '#3DFFC0',
  'catering-booth': '#FFE135',
}

const TYPE_BG: Record<string, string> = {
  'ice-cream-cake': '#FF3EA5',
  'scoop-box':      '#3DFFC0',
  'catering-booth': '#FFE135',
}

interface OrderTypeCardProps {
  type: CustomOrderType
  isSelected: boolean
  onSelect: () => void
}

export default function OrderTypeCard({
  type,
  isSelected,
  onSelect,
}: OrderTypeCardProps) {
  const color  = TYPE_COLORS[type.id] ?? '#FF3EA5'
  const isLemon = type.id === 'catering-booth'

  return (
    <motion.button
      onClick={onSelect}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'relative w-full text-left flex flex-col gap-4 p-5 rounded-[12px] border-2 transition-colors duration-150',
        isSelected
          ? 'border-[#FF3EA5] bg-[#FF3EA5]/5'
          : 'border-[#E0E0E0] bg-white hover:border-[#FF3EA5]/40'
      )}
      aria-pressed={isSelected}
    >
      {/* Icon badge */}
      <div
        className="w-14 h-14 rounded-[12px] flex items-center justify-center"
        style={{
          backgroundColor: `${color}20`,
          color,
        }}
      >
        {TYPE_ICONS[type.id]}
      </div>

      {/* Content */}
      <div className="space-y-1.5 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className={cn(
            'font-nunito font-[800] text-base leading-tight transition-colors',
            isSelected ? 'text-[#FF3EA5]' : 'text-[#1A1A2E]'
          )}>
            {type.name}
          </h3>
          <ChevronRight
            size={16}
            className={cn(
              'mt-0.5 flex-shrink-0 transition-colors',
              isSelected ? 'text-[#FF3EA5]' : 'text-[#1A1A2E]/25'
            )}
          />
        </div>

        <p className="font-nunito text-sm text-[#1A1A2E]/55 leading-relaxed">
          {type.description}
        </p>
      </div>

      {/* Meta info */}
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#F0F0F0]">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} className="text-[#1A1A2E]/35" />
          <span className="font-nunito text-xs text-[#1A1A2E]/45">
            {type.leadTimeDays === 1
              ? '1 day lead time'
              : `${type.leadTimeDays} days lead time`}
          </span>
        </div>
        <span
          className="font-nunito font-[800] text-sm"
          style={{ color }}
        >
          From {formatPrice(type.startingPrice)}
        </span>
      </div>

      {/* Options / sizes / event types */}
      {(type.sizes || type.options || type.eventTypes) && (
        <div className="flex flex-wrap gap-1.5">
          {(type.sizes ?? type.options ?? type.eventTypes ?? []).map((opt) => (
            <span
              key={opt}
              className="font-nunito font-[700] text-[10px] px-2 py-0.5 rounded-[3px] uppercase tracking-wide"
              style={{ backgroundColor: `${color}15`, color }}
            >
              {opt}
            </span>
          ))}
        </div>
      )}

      {/* Selected ring */}
      {isSelected && (
        <motion.div
          layoutId="custom-type-ring"
          className="absolute -inset-0.5 rounded-[13px] border-2 border-[#FF3EA5] pointer-events-none"
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.button>
  )
}
