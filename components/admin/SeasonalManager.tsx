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
          <Sparkles size={16} className="text-[#C4783C]" />
          <h3 className="font-sans font-[800] text-sm text-[#191512]">
            Sorotan Musiman
          </h3>
          <span className="font-sans font-[800] text-[11px] bg-[#C4783C]/15 text-[#C4783C] px-2 py-0.5 rounded-[99px]">
            {seasonal.length} aktif
          </span>
        </div>
        <button
          onClick={() => setAdding((v) => !v)}
          className={cn(
            'flex items-center gap-1.5 font-sans font-[700] text-xs px-3 py-1.5 rounded-[10px] border transition-colors',
            adding
              ? 'bg-[#191512] border-[#191512] text-white'
              : 'bg-white border-[#D4C9B5] text-[#191512] hover:border-[#C4783C] hover:text-[#C4783C]'
          )}
        >
          <Plus size={12} strokeWidth={3} />
          Tambah Musiman
        </button>
      </div>

      {/* Add flavor picker */}
      {adding && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-[#FFF8F0] border border-[#C4783C]/30 rounded-[14px] p-3 space-y-2"
        >
          <p className="font-sans font-[700] text-xs text-[#C4783C]">
            Pilih rasa buat ditambah ke Sorotan Musiman:
          </p>
          <div data-lenis-prevent className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto scrollbar-thin">
            {addableFlavors.map((f) => (
              <button
                key={f.id}
                onClick={() => { onAdd(f.id); setAdding(false) }}
                className="font-sans font-[700] text-xs px-3 py-1.5 rounded-[99px] bg-white border border-[#D4C9B5] text-[#191512] hover:border-[#C4783C] hover:text-[#C4783C] transition-colors flex items-center gap-1.5"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: CATEGORY_COLORS[f.category] }}
                />
                {f.name}
              </button>
            ))}
            {addableFlavors.length === 0 && (
              <p className="font-sans text-xs text-[#191512]/70 py-2">
                Semua rasa sudah masuk sorotan musiman.
              </p>
            )}
          </div>
        </motion.div>
      )}

      {/* Current seasonal */}
      {seasonalFlavors.length === 0 ? (
        <p className="font-sans text-sm text-[#191512]/70 italic py-2">
          Belum ada rasa musiman aktif. Tambah dari atas.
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
                <span className="font-sans font-[700] text-sm text-[#191512]">
                  {flavor.name}
                </span>
                <button
                  onClick={() => onRemove(flavor.id)}
                  className="w-5 h-5 rounded-full flex items-center justify-center text-[#191512]/60 hover:text-[#F2612F] hover:bg-[#F2612F]/10 transition-colors"
                  aria-label={`Hapus ${flavor.name} dari musiman`}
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
