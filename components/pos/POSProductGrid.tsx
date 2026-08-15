'use client'

// ============================================================
// SCOOPZZ! — POS Product Grid
// ============================================================

import { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import { PRODUCTS } from '@/data/products'
import { CATEGORY_COLORS, CATEGORY_NAMES, CATEGORIES } from '@/data/flavors'
import { FORMAT_MAP } from '@/data/formats'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { nanoid } from 'nanoid'
import type { CategoryId, FormatId } from '@/types/product'
import type { CartItem } from '@/types/cart'

interface POSProductGridProps {
  onAddItem: (item: Omit<CartItem, 'qty'>) => void
}

const ALL_CATS: (CategoryId | 'all')[] = ['all', ...CATEGORIES]

export default function POSProductGrid({ onAddItem }: POSProductGridProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all')

  const filtered = useMemo(() =>
    PRODUCTS.filter((p) =>
      p.isAvailable && (activeCategory === 'all' || p.categoryId === activeCategory)
    ),
    [activeCategory]
  )

  function handleTap(productId: string) {
    const product = PRODUCTS.find((p) => p.id === productId)
    if (!product) return

    const format: FormatId = product.formatIds[0]
    const formatData = FORMAT_MAP[format]

    onAddItem({
      id: nanoid(8),
      name: product.name,
      format,
      formatName: formatData?.name ?? format,
      scoopCount: 1,
      flavors: [product.id],
      flavorNames: [product.name],
      toppings: [],
      toppingNames: [],
      price: product.basePrice + (formatData?.basePriceAdd ?? 0),
      type: 'regular',
    })
  }

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Category filter — horizontal scroll */}
      <div className="flex-shrink-0 px-3 pt-3 pb-2">
        <div className="flex gap-1.5 overflow-x-auto scrollbar-hide pb-1">
          {ALL_CATS.map((cat) => {
            const isActive = activeCategory === cat
            const color = cat !== 'all' ? CATEGORY_COLORS[cat] : '#F2612F'
            const count = cat === 'all'
              ? PRODUCTS.filter((p) => p.isAvailable).length
              : PRODUCTS.filter((p) => p.isAvailable && p.categoryId === cat).length

            return (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={cn(
                  'flex-shrink-0 flex items-center gap-1.5 font-sans font-[800] text-xs px-3 py-2 rounded-[99px] border transition-colors whitespace-nowrap',
                  isActive
                    ? 'text-white border-transparent'
                    : 'bg-white border-[#D4C9B5] text-[#191512]/55 hover:border-[#F2612F]/40'
                )}
                style={isActive ? { backgroundColor: color, borderColor: color } : undefined}
              >
                {cat === 'all' ? 'All' : CATEGORY_NAMES[cat]}
                <span className={cn(
                  'font-sans text-[10px] px-1.5 py-0.5 rounded-full',
                  isActive ? 'bg-black/15 text-white' : 'bg-[#EFE6D4] text-[#191512]/70'
                )}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Product tiles — scrollable */}
      <div className="flex-1 overflow-y-auto px-3 pb-3">
        <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2">
          {filtered.map((product) => {
            const color = CATEGORY_COLORS[product.categoryId]
            const isLight = product.categoryId === 'indulge-mode'

            return (
              <motion.button
                key={product.id}
                onClick={() => handleTap(product.id)}
                whileTap={{ scale: 0.93 }}
                transition={{ duration: 0.1 }}
                className="relative flex flex-col items-start gap-2 p-3 rounded-[14px] bg-white border border-[#D4C9B5] text-left hover:border-[#F2612F]/40 active:bg-[#F2612F]/5 transition-colors group"
              >
                {/* Color strip */}
                <div
                  className="w-full h-1.5 rounded-full mb-0.5"
                  style={{ backgroundColor: `${color}40` }}
                />

                {/* Name */}
                <p className="font-sans font-[800] text-xs text-[#191512] leading-tight group-hover:text-[#F2612F] transition-colors line-clamp-2">
                  {product.name}
                </p>

                {/* Category badge */}
                <span
                  className="font-sans font-[800] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-[8px]"
                  style={{
                    backgroundColor: `${color}18`,
                    color: isLight ? '#191512' : color,
                  }}
                >
                  {CATEGORY_NAMES[product.categoryId]}
                </span>

                {/* Price + add */}
                <div className="w-full flex items-center justify-between mt-auto pt-1 border-t border-[#EFE6D4]">
                  <span className="font-sans font-[800] text-sm text-[#191512]">
                    {formatPrice(product.basePrice)}
                  </span>
                  <div className="w-7 h-7 rounded-[10px] bg-[#F2612F] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <Plus size={13} className="text-white" strokeWidth={2.5} />
                  </div>
                </div>
              </motion.button>
            )
          })}
        </div>
      </div>
    </div>
  )
}
