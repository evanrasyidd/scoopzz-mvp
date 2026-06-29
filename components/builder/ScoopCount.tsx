'use client'

// ============================================================
// SCOOPZZ! — Scoop Count Selector (Step 2)
// ============================================================

import { motion } from 'framer-motion'
import { cn, formatPrice } from '@/lib/utils'
import { SCOOP_PRICES } from '@/types/product'
import type { ScoopCount } from '@/types/product'

const OPTIONS: { count: ScoopCount; label: string; tagline: string }[] = [
  { count: 1, label: 'Single',  tagline: 'Keep it clean.' },
  { count: 2, label: 'Double',  tagline: 'A solid choice.' },
  { count: 3, label: 'Triple',  tagline: 'Go all in.' },
]

// Visual scoop stack
function ScoopStack({ count, active }: { count: ScoopCount; active: boolean }) {
  const color = active ? '#FF3EA5' : '#E0E0E0'
  const highlight = active ? '#FF6BBF' : '#EBEBEB'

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
          borderTop: `28px solid ${active ? '#FFE135' : '#E8E8E8'}`,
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
        <h2 className="font-display text-[36px] sm:text-[44px] text-[#1A1A2E] leading-none">
          HOW MANY SCOOPS?
        </h2>
        <p className="font-nunito text-sm text-[#1A1A2E]/50">
          Each scoop slot = one flavor of your choice.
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
                'relative flex flex-col items-center gap-3 py-5 px-3 rounded-[12px] border-2 transition-colors duration-150',
                isSelected
                  ? 'border-[#FF3EA5] bg-[#FF3EA5]/5'
                  : 'border-[#E0E0E0] bg-white hover:border-[#FF3EA5]/40'
              )}
              aria-pressed={isSelected}
            >
              {/* Scoop visual */}
              <ScoopStack count={count} active={isSelected} />

              {/* Label */}
              <div className="text-center space-y-0.5">
                <p className={cn(
                  'font-nunito font-[800] text-base',
                  isSelected ? 'text-[#FF3EA5]' : 'text-[#1A1A2E]'
                )}>
                  {label}
                </p>
                <p className="font-nunito font-[800] text-sm text-[#1A1A2E]/55">
                  {formatPrice(price)}
                </p>
                <p className="font-nunito text-[11px] text-[#1A1A2E]/35 italic">
                  {tagline}
                </p>
              </div>

              {/* Selected ring */}
              {isSelected && (
                <motion.div
                  layoutId="scoop-selected-ring"
                  className="absolute -inset-0.5 rounded-[13px] border-2 border-[#FF3EA5] pointer-events-none"
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {/* Price note */}
      <p className="font-nunito text-xs text-[#1A1A2E]/40">
        Price includes format. Toppings are extra.
      </p>
    </div>
  )
}
