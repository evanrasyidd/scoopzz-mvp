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
  'ice-cream-cake': '#F2612F',
  'scoop-box':      '#B9C849',
  'catering-booth': '#E7C44D',
}

const TYPE_BG: Record<string, string> = {
  'ice-cream-cake': '#F2612F',
  'scoop-box':      '#B9C849',
  'catering-booth': '#E7C44D',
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
  const color  = TYPE_COLORS[type.id] ?? '#F2612F'
  const isLemon = type.id === 'catering-booth'

  return (
    <motion.button
      onClick={onSelect}
      whileTap={{ scale: 0.97 }}
      className={cn(
        'relative w-full text-left flex flex-col gap-4 p-5 rounded-[16px] border-2 transition-colors duration-150',
        isSelected
          ? 'border-[#F2612F] bg-[#F2612F]/5'
          : 'border-[#D4C9B5] bg-white hover:border-[#F2612F]/40'
      )}
      aria-pressed={isSelected}
    >
      {/* Icon badge */}
      <div
        className="w-14 h-14 rounded-[16px] flex items-center justify-center"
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
            'font-sans font-[800] text-base leading-tight transition-colors',
            isSelected ? 'text-[#F2612F]' : 'text-[#191512]'
          )}>
            {type.name}
          </h3>
          <ChevronRight
            size={16}
            className={cn(
              'mt-0.5 flex-shrink-0 transition-colors',
              isSelected ? 'text-[#F2612F]' : 'text-[#191512]/75'
            )}
          />
        </div>

        <p className="font-sans text-sm text-[#191512]/75 leading-relaxed">
          {type.description}
        </p>
      </div>

      {/* Meta info */}
      <div className="flex items-center justify-between gap-3 pt-2 border-t border-[#EFE6D4]">
        <div className="flex items-center gap-1.5">
          <Calendar size={12} className="text-[#191512]/55" />
          <span className="font-sans text-xs text-[#191512]/70">
            {type.leadTimeDays === 1
              ? 'Waktu produksi 1 hari'
              : `Waktu produksi ${type.leadTimeDays} hari`}
          </span>
        </div>
        <span
          className="font-sans font-[800] text-sm"
          style={{ color }}
        >
          Mulai {formatPrice(type.startingPrice)}
        </span>
      </div>

      {/* Options / sizes / event types */}
      {(type.sizes || type.options || type.eventTypes) && (
        <div className="flex flex-wrap gap-1.5">
          {(type.sizes ?? type.options ?? type.eventTypes ?? []).map((opt) => (
            <span
              key={opt}
              className="font-sans font-[700] text-[10px] px-2 py-0.5 rounded-[8px] uppercase tracking-wide"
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
          className="absolute -inset-0.5 rounded-[16px] border-2 border-[#F2612F] pointer-events-none"
          transition={{ duration: 0.2 }}
        />
      )}
    </motion.button>
  )
}
