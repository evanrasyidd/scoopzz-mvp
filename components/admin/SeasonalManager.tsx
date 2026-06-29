'use client'

// ============================================================
// SCOOPZZ! — Seasonal Manager
// ============================================================

import { motion } from 'framer-motion'
import { Plus, X, Sparkles } from 'lucide-react'
import { useState } from 'react'
import { FLAVORS, CATEGORY_COLORS } from '@/data/flavors'
import { cn } from '@/lib/utils'
import type { Flavor } from '@/types/product'

interface SeasonalManagerProps {
  seasonal: string[]
  available: string[]
  onAdd: (id: string) => void
  onRemove: (id: string) => void
}

export default function SeasonalManager({
  seasonal,
  available,
  onAdd,
  onRemove,
}: SeasonalManagerProps) {
  const [adding, setAdding] = useState(false)

  // Flavors not already in seasonal and not isSeasonal (base seasonal)
  const addableFlavors = FLAVORS.filter(
    (f) => !seasonal.includes(f.id) && !f.isSeasonal
  )

  const seasonalFlavors = FLAVORS.filter((f) => seasonal.includes(f.id))

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <Sparkles size={16} className="text-[#FF8C42]" />
          <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            Seasonal Spotlight
          </h3>
          <span className="font-nunito font-[800] text-[11px] bg-[#FF8C42]/15 text-[#FF8C42] px-2 py-0.5 rounded-[99px]">
            {seasonal.length} active
          </span>
        </div>
        <button
          onClick={() => setAdding((v) => !v)}
          className={cn(
            'flex items-center gap-1.5 font-nunito font-[700] text-xs px-3 py-1.5 rounded-[5px] border transition-colors',
            adding
              ? 'bg-[#1A1A2E] border-[#1A1A2E] text-white'
              : 'bg-white border-[#E0E0E0] text-[#1A1A2E] hover:border-[#FF8C42] hover:text-[#FF8C42]'
          )}
        >
          <Plus size={12} strokeWidth={3} />
          Add Seasonal
        </button>
      </div>

      {/* Add flavor picker */}
      {adding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-[#FFF8F0] border border-[#FF8C42]/30 rounded-[10px] p-3 space-y-2"
        >
          <p className="font-nunito font-[700] text-xs text-[#FF8C42]">
            Select a flavor to add to Seasonal Spotlight:
          </p>
          <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
            {addableFlavors.map((f) => (
              <button
                key={f.id}
                onClick={() => { onAdd(f.id); setAdding(false) }}
                className="font-nunito font-[700] text-xs px-3 py-1.5 rounded-[99px] bg-white border border-[#E0E0E0] text-[#1A1A2E] hover:border-[#FF8C42] hover:text-[#FF8C42] transition-colors flex items-center gap-1.5"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[f.category] }}
                />
                {f.name}
              </button>
            ))}
            {addableFlavors.length === 0 && (
              <p className="font-nunito text-xs text-[#1A1A2E]/40 py-2">
                All flavors already in seasonal spotlight.
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Current seasonal */}
      {seasonalFlavors.length === 0 ? (
        <p className="font-nunito text-sm text-[#1A1A2E]/40 italic py-2">
          No seasonal flavors active. Add one above.
        </p>
      ) : (
        <div className="flex flex-wrap gap-2">
          {seasonalFlavors.map((flavor) => {
            const color = CATEGORY_COLORS[flavor.category]
            return (
              <motion.div
                key={flavor.id}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.85 }}
                className="flex items-center gap-2 pl-3 pr-2 py-2 rounded-[99px] border"
                style={{ borderColor: `${color}40`, backgroundColor: `${color}10` }}
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ backgroundColor: color }}
                />
                <span className="font-nunito font-[700] text-sm text-[#1A1A2E]">
                  {flavor.name}
                </span>
                <button
                  onClick={() => onRemove(flavor.id)}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[#1A1A2E]/30 hover:text-[#FF3EA5] hover:bg-[#FF3EA5]/10 transition-colors"
                  aria-label={`Remove ${flavor.name} from seasonal`}
                >
                  <X size={11} />
                </button>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}
