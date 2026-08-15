'use client'

// ============================================================
// SCOOPZZ! — Scoop Count Selector (Step 2)
// ============================================================

import { motion } from 'framer-motion'
import { cn, formatPrice } from '@/lib/utils'
import { SCOOP_PRICES } from '@/types/product'
import type { ScoopCount } from '@/types/product'

const OPTIONS: { count: ScoopCount; label: string; tagline: string }[] = [
  { count: 1, label: 'Single',  tagline: 'Pas buat pelan-pelan.' },
  { count: 2, label: 'Double',  tagline: 'Pilihan paling aman.' },
  { count: 3, label: 'Triple',  tagline: 'Yaudah gas aja.' },
]

// Visual scoop stack
function ScoopStack({ count, active }: { count: ScoopCount; active: boolean }) {
  const color = active ? '#F2612F' : '#D4C9B5'
  const highlight = active ? '#E8557E' : '#EDE4D2'

  const scoops = Array.from({ length: count })

  return (
    <div className="relative flex flex-col items-center justify-end h-[88px]">
      {scoops.map((_, i) => {
        const bottom = 8 + i * 24
        const size = 44 - i * 4
        return (
          <motion.div
            key={i}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: i * 0.06, duration: 0.25 }}
            className="absolute rounded-full border-2 border-white/50"
            style={{
              width: size,
              height: size,
              bottom,
              backgroundColor: color,
              zIndex: i + 1,
            }}
          >
            {/* Highlight */}
            <div
              className="absolute top-1 left-1 w-3 h-3 rounded-full opacity-50"
              style={{ backgroundColor: highlight }}
            />
          </motion.div>
        )
      })}
      {/* Cone base */}
      <div
        className="absolute bottom-0 w-0 h-0"
        style={{
          borderLeft: '16px solid transparent',
          borderRight: '16px solid transparent',
          borderTop: `28px solid ${active ? '#E7C44D' : '#D4C9B5'}`,
        }}
      />
    </div>
  )
}

interface ScoopCountProps {
  selected: ScoopCount
  onSelect: (count: ScoopCount) => void
  formatPriceAdd: number
}

export default function ScoopCount({
  selected,
  onSelect,
  formatPriceAdd,
}: ScoopCountProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-[36px] sm:text-[44px] text-[#191512] leading-none">
          MAU BERAPA SCOOP?
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          Tiap scoop bisa diisi rasa yang beda.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg">
        {OPTIONS.map(({ count, label, tagline }) => {
          const isSelected = selected === count
          const price = SCOOP_PRICES[count] + formatPriceAdd

          return (
            <motion.button
              key={count}
              onClick={() => onSelect(count)}
              whileTap={{ scale: 0.95 }}
              className={cn(
                'relative flex flex-col items-center gap-3 py-5 px-3 rounded-[16px] border-2 transition-colors duration-150',
                isSelected
                  ? 'border-[#F2612F] bg-[#F2612F]/5'
                  : 'border-[#D4C9B5] bg-white hover:border-[#F2612F]/40'
              )}
              aria-pressed={isSelected}
            >
              {/* Scoop visual */}
              <ScoopStack count={count} active={isSelected} />

              {/* Label */}
              <div className="text-center space-y-0.5">
                <p className={cn(
                  'font-sans font-[800] text-base',
                  isSelected ? 'text-[#F2612F]' : 'text-[#191512]'
                )}>
                  {label}
                </p>
                <p className="font-sans font-[800] text-sm text-[#191512]/80">
                  {formatPrice(price)}
                </p>
                <p className="font-sans text-[11px] text-[#191512]/55 italic">
                  {tagline}
                </p>
              </div>

              {/* Selected ring */}
              {isSelected && (
                <motion.div
                  layoutId="scoop-selected-ring"
                  className="absolute -inset-0.5 rounded-[16px] border-2 border-[#F2612F] pointer-events-none"
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Price note */}
      <p className="font-sans text-xs text-[#191512]/60">
        Harga sudah termasuk format pilihan. Topping dihitung tambahan.
      </p>
    </div>
  )
}
