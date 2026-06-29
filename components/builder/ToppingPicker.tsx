'use client'

// ============================================================
// SCOOPZZ! — Topping Picker (Step 4)
// ============================================================

import { motion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { TOPPING_GROUPS } from '@/data/toppings'
import { staggerContainer, staggerItem } from '@/lib/utils'

interface ToppingPickerProps {
  selectedToppings: string[]
  onToggle: (toppingId: string) => void
  onClear: () => void
}

const GROUP_COLORS: Record<string, string> = {
  'crunch':        '#FFE135',
  'sauce':         '#FF3EA5',
  'fresh-fruit':   '#3DFFC0',
  'whipped-cream': '#FAFAFA',
  'mochi-bits':    '#B06EFF',
}

export default function ToppingPicker({
  selectedToppings,
  onToggle,
  onClear,
}: ToppingPickerProps) {
  const totalSelected = selectedToppings.length

  return (
    <div className="space-y-5">
      <div className="flex items-end justify-between gap-3">
        <div className="space-y-1">
          <h2 className="font-display text-[36px] sm:text-[44px] text-[#1A1A2E] leading-none">
            ADD TOPPINGS
          </h2>
          <p className="font-nunito text-sm text-[#1A1A2E]/50">
            Optional — mix and match from 5 groups.
          </p>
        </div>

        {totalSelected > 0 && (
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="font-nunito font-[800] text-xs text-[#FF3EA5]">
              {totalSelected} selected
            </span>
            <button
              onClick={onClear}
              className="font-nunito font-[700] text-xs text-[#1A1A2E]/40 hover:text-[#FF3EA5] transition-colors underline underline-offset-2"
            >
              Clear all
            </button>
          </div>
        )}
      </div>

      {/* Groups */}
      <div className="space-y-6">
        {TOPPING_GROUPS.map((group) => {
          const groupColor = GROUP_COLORS[group.id] ?? '#E0E0E0'
          const selectedInGroup = group.items.filter((t) =>
            selectedToppings.includes(t.id)
          ).length

          return (
            <div key={group.id} className="space-y-2.5">
              {/* Group header */}
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: groupColor }}
                />
                <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E] uppercase tracking-wider">
                  {group.name}
                </h3>
                {selectedInGroup > 0 && (
                  <span className="font-nunito font-[800] text-[10px] bg-[#FF3EA5] text-white px-1.5 py-0.5 rounded-[99px]">
                    {selectedInGroup}
                  </span>
                )}
              </div>

              {/* Topping chips */}
              <motion.div
                variants={staggerContainer}
                initial="initial"
                whileInView="animate"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {group.items.map((topping) => {
                  const isSelected = selectedToppings.includes(topping.id)

                  return (
                    <motion.button
                      key={topping.id}
                      variants={staggerItem}
                      onClick={() => onToggle(topping.id)}
                      whileTap={{ scale: 0.92 }}
                      className={cn(
                        'flex items-center gap-2 px-3.5 py-2 rounded-[99px] border font-nunito font-[700] text-sm transition-all duration-150',
                        isSelected
                          ? 'border-[#FF3EA5] bg-[#FF3EA5] text-white'
                          : 'border-[#E0E0E0] bg-white text-[#1A1A2E] hover:border-[#FF3EA5]/50 hover:bg-[#FF3EA5]/5'
                      )}
                      aria-pressed={isSelected}
                    >
                      {/* Toggle icon */}
                      <span className={cn(
                        'w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-colors',
                        isSelected ? 'bg-white/25' : 'bg-[#F0F0F0]'
                      )}>
                        {isSelected
                          ? <Minus size={9} strokeWidth={3} className="text-white" />
                          : <Plus size={9} strokeWidth={3} className="text-[#1A1A2E]/40" />
                        }
                      </span>

                      {/* Name */}
                      <span>{topping.name}</span>

                      {/* Price */}
                      <span className={cn(
                        'font-nunito font-[800] text-[11px]',
                        isSelected ? 'text-white/80' : 'text-[#1A1A2E]/40'
                      )}>
                        +{formatPrice(topping.price)}
                      </span>
                    </motion.button>
                  )
                })}
              </motion.div>
            </div>
          )
        })}
      </div>

      {/* Skip note */}
      <p className="font-nunito text-xs text-[#1A1A2E]/35 italic">
        No pressure — you can skip toppings and proceed to summary.
      </p>
    </div>
  )
}
