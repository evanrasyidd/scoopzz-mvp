'use client'

// ============================================================
// SCOOPZZ! — Flavor Picker (Step 3)
// ============================================================

import { useState } from 'react'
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
  scoopCount,
  selectedId,
  available,
  soldOut,
  onSelect,
  onClear,
}: {
  slot: number
  scoopCount: ScoopCount
  selectedId: string
  available: string[]
  soldOut: string[]
  onSelect: (id: string) => void
  onClear: () => void
}) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all')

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

  const ordinalLabel = ['1st', '2nd', '3rd'][slot] ?? `${slot + 1}th`

  return (
    <div className="relative">
      {/* Slot header */}
      <div className="flex items-center gap-2 mb-2">
        <div
          className="w-6 h-6 rounded-full flex items-center justify-center font-nunito font-[800] text-[11px]"
          style={
            selectedFlavor
              ? { backgroundColor: CATEGORY_COLORS[selectedFlavor.category], color: 'white' }
              : { backgroundColor: '#E0E0E0', color: '#888' }
          }
        >
          {slot + 1}
        </div>
        <span className="font-nunito font-[700] text-sm text-[#1A1A2E]/60">
          {ordinalLabel} Scoop
        </span>
      </div>

      {/* Trigger button */}
      <button
        onClick={() => setOpen((v) => !v)}
        className={cn(
          'w-full flex items-center justify-between gap-3 px-4 py-3 rounded-[10px] border-2 transition-colors',
          open
            ? 'border-[#FF3EA5] bg-[#FF3EA5]/4'
            : selectedFlavor
            ? 'border-[#E0E0E0] bg-white hover:border-[#FF3EA5]/50'
            : 'border-dashed border-[#CCCCCC] bg-white hover:border-[#FF3EA5]/50'
        )}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          {selectedFlavor ? (
            <>
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: selectedColor }}
              />
              <span className="font-nunito font-[700] text-sm text-[#1A1A2E] truncate">
                {selectedFlavor.name}
              </span>
              <span
                className="font-nunito font-[800] text-[10px] px-1.5 py-0.5 rounded-[3px] flex-shrink-0"
                style={{
                  backgroundColor: `${selectedColor}20`,
                  color: selectedColor,
                }}
              >
                {CATEGORY_NAMES[selectedFlavor.category]}
              </span>
            </>
          ) : (
            <span className="font-nunito text-sm text-[#1A1A2E]/35 italic">
              Choose flavor for scoop {slot + 1}…
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 flex-shrink-0">
          {selectedFlavor && (
            <span
              onClick={(e) => { e.stopPropagation(); onClear() }}
              className="p-1 rounded-full hover:bg-[#FF3EA5]/10 text-[#1A1A2E]/30 hover:text-[#FF3EA5] transition-colors cursor-pointer"
            >
              <X size={13} />
            </span>
          )}
          <motion.span
            animate={{ rotate: open ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="text-[#1A1A2E]/35"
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
            className="absolute top-full left-0 right-0 z-50 mt-1.5 bg-white border border-[#E0E0E0] rounded-[12px] shadow-lg overflow-hidden"
          >
            {/* Search */}
            <div className="p-2 border-b border-[#F0F0F0]">
              <div className="relative">
                <Search size={13} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-[#1A1A2E]/30" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search flavors…"
                  className="w-full pl-8 pr-3 py-1.5 rounded-[6px] text-xs font-nunito bg-[#F8F8F8] border border-[#EEEEEE] focus:outline-none focus:border-[#FF3EA5]"
                  autoFocus
                />
              </div>
            </div>

            {/* Category tabs */}
            <div className="flex gap-1 px-2 py-1.5 border-b border-[#F0F0F0] overflow-x-auto scrollbar-hide">
              {(['all', ...CATEGORIES.filter(c => c !== 'seasonal')] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={cn(
                    'flex-shrink-0 font-nunito font-[800] text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-[99px] transition-colors',
                    activeCategory === cat
                      ? 'bg-[#FF3EA5] text-white'
                      : 'bg-[#F5F5F5] text-[#1A1A2E]/50 hover:text-[#1A1A2E]'
                  )}
                >
                  {cat === 'all' ? 'All' : CATEGORY_NAMES[cat]}
                </button>
              ))}
            </div>

            {/* Flavor list */}
            <div className="max-h-[240px] overflow-y-auto p-1.5">
              {filteredFlavors.length === 0 ? (
                <p className="text-center font-nunito text-xs text-[#1A1A2E]/40 py-6">
                  No flavors found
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
                          setOpen(false)
                          setSearch('')
                        }
                      }}
                      disabled={isSoldOut}
                      className={cn(
                        'w-full flex items-center gap-2.5 px-3 py-2 rounded-[8px] text-left transition-colors',
                        isSelected
                          ? 'bg-[#FF3EA5]/10 text-[#FF3EA5]'
                          : isSoldOut
                          ? 'opacity-40 cursor-not-allowed'
                          : 'hover:bg-[#F8F8F8] text-[#1A1A2E]'
                      )}
                    >
                      <span
                        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: isSoldOut ? '#CCCCCC' : dotColor }}
                      />
                      <span className={cn(
                        'font-nunito font-[700] text-sm flex-1',
                        isSoldOut && 'line-through'
                      )}>
                        {flavor.name}
                      </span>
                      {isSoldOut && (
                        <span className="font-nunito font-[800] text-[9px] text-[#AAAAAA] uppercase">
                          Sold Out
                        </span>
                      )}
                      {isSelected && !isSoldOut && (
                        <span className="font-nunito font-[800] text-[10px] text-[#FF3EA5]">✓</span>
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

  const slots = Array.from({ length: scoopCount }, (_, i) => i)

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <h2 className="font-display text-[36px] sm:text-[44px] text-[#1A1A2E] leading-none">
          PICK YOUR FLAVORS
        </h2>
        <p className="font-nunito text-sm text-[#1A1A2E]/50">
          {scoopCount === 1
            ? 'Choose 1 flavor for your scoop.'
            : `Choose ${scoopCount} flavors — mix or match.`}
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
                scoopCount={scoopCount}
                selectedId={selectedFlavors[slot] ?? ''}
                available={available}
                soldOut={soldOut}
                onSelect={(id) => onFlavorChange(slot, id)}
                onClear={() => onFlavorClear(slot)}
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <p className="font-nunito text-xs text-[#1A1A2E]/35">
        Tip: Weird &amp; Wild flavors go surprisingly well together.
      </p>
    </div>
  )
}
