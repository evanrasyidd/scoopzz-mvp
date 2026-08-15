'use client'

// ============================================================
// SCOOPZZ! — Product Card
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Check } from 'lucide-react'
import Link from 'next/link'
import CategoryBadge from '@/components/shared/CategoryBadge'
import PriceTag from '@/components/shared/PriceTag'
import SoldOutOverlay from '@/components/menu/SoldOutOverlay'
import IceCreamArt, { variantFromId } from '@/components/shared/IceCreamArt'
import { useCartStore } from '@/stores/cart.store'
import { useFlavorsStore } from '@/stores/flavors.store'
import { CATEGORY_COLORS } from '@/data/flavors'
import { FORMAT_MAP } from '@/data/formats'
import { cn } from '@/lib/utils'
import { nanoid } from 'nanoid'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const [added, setAdded] = useState(false)
  const addItem = useCartStore((s) => s.addItem)
  const isSoldOut = useFlavorsStore((s) => s.soldOut.includes(product.id))

  const bgColor = CATEGORY_COLORS[product.categoryId]
  const isUnavailable = !product.isAvailable || isSoldOut

  function handleQuickAdd() {
    if (isUnavailable) return

    // Quick add: use first available format, single scoop
    const format = product.formatIds[0]
    const formatData = FORMAT_MAP[format]

    addItem({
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
      qty: 1,
      type: 'regular',
    })

    setAdded(true)
    setTimeout(() => setAdded(false), 1800)
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.25 }}
      className={cn(
        'ticket group relative flex flex-col overflow-hidden',
        isUnavailable && 'opacity-70'
      )}
    >
      {/* Image area — solid category color, ink illustration pops */}
      <div
        className="relative h-[160px] sm:h-[180px] flex items-center justify-center overflow-hidden flex-shrink-0"
        style={{ backgroundColor: bgColor }}
      >
        {/* Variative ice cream illustration */}
        <div className="w-[100px] h-[100px] sm:w-[120px] sm:h-[120px]">
          <IceCreamArt color="#191512" variant={variantFromId(product.id)} />
        </div>

        {/* Hover scale on illustration */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/4 transition-colors duration-200 pointer-events-none" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <CategoryBadge category={product.categoryId} size="sm" />
        </div>

        {/* Format count badge */}
        <div className="absolute top-3 right-3">
          <span className="font-sans font-[700] text-[10px] bg-[#191512] text-[#F7F2E9] px-2 py-0.5 rounded-[8px]">
            {product.formatIds.length} format
          </span>
        </div>

        {/* Sold out overlay */}
        {isSoldOut && <SoldOutOverlay />}
      </div>

      {/* Card body */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Ticket punch row */}
        <div className="flex items-center justify-between">
          {[0, 1, 2].map((n) => (
            <span
              key={n}
              className="w-1.5 h-1.5 rounded-full border border-[#191512]/30"
            />
          ))}
        </div>

        <h3 className="font-sans font-[800] text-[15px] text-[#191512] leading-tight group-hover:text-[#D6472B] transition-colors">
          {product.name}
        </h3>

        <p className="font-sans text-xs text-[#191512]/75 leading-relaxed line-clamp-2 flex-1">
          {product.description}
        </p>

        {/* Available formats pills */}
        <div className="flex flex-wrap gap-1 mt-1">
          {product.formatIds.slice(0, 3).map((fid) => (
            <span
              key={fid}
              className="font-sans font-[700] text-[9px] uppercase tracking-wide px-1.5 py-0.5 rounded-[8px] bg-[#191512] text-[#F7F2E9]"
            >
              {FORMAT_MAP[fid]?.name ?? fid}
            </span>
          ))}
          {product.formatIds.length > 3 && (
            <span className="font-sans font-[700] text-[9px] px-1.5 py-0.5 rounded-[8px] bg-[#191512] text-[#F7F2E9]">
              +{product.formatIds.length - 3}
            </span>
          )}
        </div>

        {/* Price + action row */}
        <div className="flex items-center justify-between pt-2 mt-auto border-t border-dashed border-[#191512]/30">
          <div className="flex items-center gap-1.5">
            <span className="font-mono font-[700] text-[10px] uppercase tracking-widest text-[#191512]/60">
              Harga
            </span>
            <PriceTag amount={product.basePrice} size="md" />
          </div>

          <div className="flex items-center gap-2">
            {/* Build with this flavor link */}
            <Link
              href="/builder"
              className="font-sans font-[700] text-[11px] text-[#191512]/70 hover:text-[#D6472B] transition-colors"
            >
              Racik
            </Link>

            {/* Quick add button */}
            <motion.button
              onClick={handleQuickAdd}
              disabled={isUnavailable}
              whileTap={isUnavailable ? {} : { scale: 0.92 }}
              className={cn(
                'w-8 h-8 rounded-[10px] flex items-center justify-center transition-colors',
                isUnavailable
                  ? 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
                  : added
                  ? 'bg-[#B9C849] text-[#191512]'
                  : 'bg-[#F2612F] text-white hover:bg-[#D1541D]'
              )}
              aria-label={added ? 'Sudah masuk keranjang' : `Masukkan ${product.name} ke keranjang`}
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={added ? 'check' : 'plus'}
                  initial={{ scale: 0, rotate: -90 }}
                  animate={{ scale: 1, rotate: 0 }}
                  exit={{ scale: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {added ? <Check size={14} strokeWidth={3} /> : <Plus size={14} strokeWidth={2.5} />}
                </motion.span>
              </AnimatePresence>
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  )
}
