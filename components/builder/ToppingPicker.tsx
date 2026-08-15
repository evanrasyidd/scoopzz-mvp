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
  'crunch':        '#E7C44D',
  'sauce':         '#F2612F',
  'fresh-fruit':   '#B9C849',
  'whipped-cream': '#EDE7DC',
  'mochi-bits':    '#7A5AA8',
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
          <h2 className="font-display text-[36px] sm:text-[44px] text-[#191512] leading-none">
            TAMBAHAN TOPPING
          </h2>
          <p className="font-sans text-sm text-[#191512]/70">
            Opsional — bebas pilih dari 5 kelompok topping.
          </p>
        </div>

        {totalSelected > 0 && (
          <div className="flex items-center gap-3 flex-shrink-0">
            <span className="font-sans font-[800] text-xs text-[#F2612F]">
              {totalSelected} dipilih
            </span>
            <button
              onClick={onClear}
              className="font-sans font-[700] text-xs text-[#191512]/60 hover:text-[#F2612F] transition-colors underline underline-offset-2"
            >
              Hapus semua
            </button>
          </div>
        )}
      </div>

      {/* Groups */}
      <div className="space-y-6">
        {TOPPING_GROUPS.map((group) => {
          const groupColor = GROUP_COLORS[group.id] ?? '#D4C9B5'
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
                <h3 className="font-sans font-[800] text-sm text-[#191512] uppercase tracking-wider">
                  {group.name}
                </h3>
                {selectedInGroup > 0 && (
                  <span className="font-sans font-[800] text-[10px] bg-[#F2612F] text-white px-1.5 py-0.5 rounded-[99px]">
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
                        'flex items-center gap-2 px-3.5 py-2 rounded-[99px] border font-sans font-[700] text-sm transition-all duration-150',
                        isSelected
                          ? 'border-[#F2612F] bg-[#F2612F] text-white'
                          : 'border-[#D4C9B5] bg-white text-[#191512] hover:border-[#F2612F]/50 hover:bg-[#F2612F]/5'
                      )}
                      aria-pressed={isSelected}
                    >
                      {/* Toggle icon */}
                      <span className={cn(
                        'w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-colors',
                        isSelected ? 'bg-white/25' : 'bg-[#EFE6D4]'
                      )}>
                        {isSelected
                          ? <Minus size={9} strokeWidth={3} className="text-white" />
                          : <Plus size={9} strokeWidth={3} className="text-[#191512]/60" />
                        }
                      </span>

                      {/* Name */}
                      <span>{topping.name}</span>

                      {/* Price */}
                      <span className={cn(
                        'font-sans font-[800] text-[11px]',
                        isSelected ? 'text-white/80' : 'text-[#191512]/60'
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
      <p className="font-sans text-xs text-[#191512]/55 italic">
        Tenang aja, topping bisa dilewati kok. Lanjut ke ringkasan kalau udah yakin.
      </p>
    </div>
  )
}
