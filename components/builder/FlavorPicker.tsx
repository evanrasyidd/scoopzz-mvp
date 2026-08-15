'use client'

// ============================================================
// SCOOPZZ! — Flavor Picker (Step 3)
// ============================================================

import { useRef, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronDown, Search } from 'lucide-react'
import { cn } from '@/lib/utils'
import { FLAVORS, CATEGORY_COLORS, CATEGORY_NAMES, CATEGORIES } from '@/data/flavors'
import { useFlavorsStore } from '@/stores/flavors.store'
import type { ScoopCount, CategoryId } from '@/types/product'

interface FlavorPickerProps {
  scoopCount: ScoopCount
  selectedFlavors: string[]         // length === scoopCount
  onFlavorChange: (slot: number, flavorId: string) => void
  onFlavorClear: (slot: number) => void
}

// Single slot dropdown
function FlavorSlot({
  slot,
  selectedId,
  available,
  soldOut,
  open,
  onOpenChange,
  onSelect,
  onClear,
}: {
  slot: number
  selectedId: string
  available: string[]
  soldOut: string[]
  open: boolean
  onOpenChange: (open: boolean) => void
  onSelect: (id: string) => void
  onClear: () => void
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all')

  // Close on outside click or Escape. Opening a dropdown closes the others.
  useEffect(() => {
    if (!open) return
    function onPointerDown(e: MouseEvent | TouchEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        onOpenChange(false)
      }
    }
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onOpenChange(false)
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [open, onOpenChange])

  const selectedFlavor = FLAVORS.find((f) => f.id === selectedId)
  const selectedColor = selectedFlavor
    ? CATEGORY_COLORS[selectedFlavor.category]
    : undefined

  // Filter by availability + search + category
  const filteredFlavors = FLAVORS.filter((f) => {
    const q = search.toLowerCase()
    const matchSearch = !q || f.name.toLowerCase().includes(q)
    const matchCategory = activeCategory === 'all' || f.category === activeCategory
    const matchAvailable = available.includes(f.id) || soldOut.includes(f.id)
    return matchSearch && matchCategory && matchAvailable && !f.isSeasonal
  })

  const ordinalLabel = `Scoop ${slot + 1}`

  return (
    <div className="relative" ref={rootRef}>
      {/* Slot header */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center font-sans font-[800] text-[11px]"
          style={
            selectedFlavor
              ? { backgroundColor: CATEGORY_COLORS[selectedFlavor.category], color: 'white' }
              : { backgroundColor: '#D4C9B5', color: '#888' }
          }
        >
          {slot + 1}
        </div>
        <span className="font-sans font-[700] text-sm text-[#191512]/80">
          {ordinalLabel} Scoop
        </span>
      </div>

      {/* Trigger button */}
      <button
        onClick={() => onOpenChange(!open)}
        aria-expanded={open}
        className={cn(
          'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-[14px] border-2 transition-colors',
          open
            ? 'border-[#F2612F] bg-[#F2612F]/4'
            : selectedFlavor
            ? 'border-[#D4C9B5] bg-white hover:border-[#F2612F]/50'
            : 'border-dashed border-[#C9BCA4] bg-white hover:border-[#F2612F]/50'
        )}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {selectedFlavor ? (
            <>
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: selectedColor }}
              />
              <span className="font-sans font-[700] text-sm text-[#191512] truncate">
                {selectedFlavor.name}
              </span>
              <span
                className="font-sans font-[800] text-[10px] px-1.5 py-0.5 rounded-[8px] flex-shrink-0"
                style={{
                  backgroundColor: `${selectedColor}20`,
                  color: selectedColor,
                }}
              >
                {CATEGORY_NAMES[selectedFlavor.category]}
              </span>
            </>
          ) : (
            <span className="font-sans text-sm text-[#191512]/55 italic">
              Pilih rasa untuk scoop {slot + 1}…
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          {selectedFlavor && (
            <span
              onClick={(e) => { e.stopPropagation(); onClear() }}
              className="p-1 rounded-full hover:bg-[#F2612F]/10 text-[#191512]/75 hover:text-[#F2612F] transition-colors cursor-pointer"
            >
              <X size={13} />
            </span>
          )}
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-[#191512]/55"
          >
            <ChevronDown size={16} />
          </motion.span>
        </div>
      </button>

      {/* Dropdown panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            className="absolute top-full left-0 right-0 z-50 mt-1.5 bg-white border border-[#D4C9B5] rounded-[16px] shadow-lg overflow-hidden"
          >
            {/* Search */}
            <div className="p-2 border-b border-[#EFE6D4]">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#191512]/70" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Cari rasa…"
                  className="w-full pl-8 pr-3 py-1.5 rounded-[12px] text-xs font-sans bg-[#EDE7DC] border border-[#EDE4D2] focus:outline-none focus:border-[#F2612F]"
                />
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex gap-1 px-2 py-1.5 border-b border-[#EFE6D4] overflow-x-auto scrollbar-hide">
              {(['all', ...CATEGORIES.filter(c => c !== 'seasonal')] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'flex-shrink-0 font-sans font-[800] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[99px] transition-colors',
                    activeCategory === cat
                      ? 'bg-[#F2612F] text-white'
                      : 'bg-[#EDE7DC] text-[#191512]/75 hover:text-[#191512]'
                  )}
                >
                  {cat === 'all' ? 'All' : CATEGORY_NAMES[cat]}
                </button>
              ))}
            </div>

            {/* Flavor list */}
            <div data-lenis-prevent className="max-h-[240px] overflow-y-auto p-1.5 scrollbar-thin">
              {filteredFlavors.length === 0 ? (
                <p className="text-center font-sans text-xs text-[#191512]/55 py-6">
                  Rasa tidak ditemukan
                </p>
              ) : (
                filteredFlavors.map((flavor) => {
                  const isSoldOut = soldOut.includes(flavor.id)
                  const isSelected = selectedId === flavor.id
                  const dotColor = CATEGORY_COLORS[flavor.category]

                  return (
                    <button
                      key={flavor.id}
                      onClick={() => {
                        if (!isSoldOut) {
                          onSelect(flavor.id)
                          onOpenChange(false)
                          setSearch('')
                        }
                      }}
                      disabled={isSoldOut}
                      className={cn(
                        'w-full flex items-center gap-2.5 px-3 py-2 rounded-[12px] text-left transition-colors',
                        isSelected
                          ? 'bg-[#F2612F]/10 text-[#F2612F]'
                          : isSoldOut
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-[#EDE7DC] text-[#191512]'
                      )}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: isSoldOut ? '#C9BCA4' : dotColor }}
                      />
                      <span className={cn(
                        'font-sans font-[700] text-sm flex-1',
                        isSoldOut && 'line-through'
                      )}>
                        {flavor.name}
                      </span>
                      {isSoldOut && (
                        <span className="font-sans font-[800] text-[9px] text-[#A8977E] uppercase">
                          Habis
                        </span>
                      )}
                      {isSelected && !isSoldOut && (
                        <span className="font-sans font-[800] text-[10px] text-[#F2612F]">✓</span>
                      )}
                    </button>
                  )
                })
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default function FlavorPicker({
  scoopCount,
  selectedFlavors,
  onFlavorChange,
  onFlavorClear,
}: FlavorPickerProps) {
  const available = useFlavorsStore((s) => s.available)
  const soldOut   = useFlavorsStore((s) => s.soldOut)
  const [openSlot, setOpenSlot] = useState<number | null>(null)

  const slots = Array.from({ length: scoopCount }, (_, i) => i)

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-[36px] sm:text-[44px] text-[#191512] leading-none">
          PILIH RASANYA
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          {scoopCount === 1
            ? 'Pilih 1 rasa untuk scoop kamu.'
            : `Pilih ${scoopCount} rasa — boleh sama, boleh campur.`}
        </p>
      </div>

      <div className="space-y-3 max-w-lg">
        <AnimatePresence mode="popLayout">
          {slots.map((slot) => (
            <motion.div
              key={slot}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 16 }}
              transition={{ duration: 0.25, delay: slot * 0.05 }}
            >
              <FlavorSlot
                slot={slot}
                selectedId={selectedFlavors[slot] ?? ''}
                available={available}
                soldOut={soldOut}
                open={openSlot === slot}
                onOpenChange={(open) => setOpenSlot(open ? slot : null)}
                onSelect={(id) => onFlavorChange(slot, id)}
                onClear={() => onFlavorClear(slot)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="font-sans text-xs text-[#191512]/55">
        Tips: rasa Weird &amp; Wild ternyata cocok dipadukan.
      </p>
    </div>
  )
}
