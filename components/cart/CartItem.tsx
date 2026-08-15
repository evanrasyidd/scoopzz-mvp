'use client'

// ============================================================
// SCOOPZZ! — Cart Item Row
// ============================================================

import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { CATEGORY_COLORS } from '@/data/flavors'
import { FORMAT_MAP } from '@/data/formats'
import { useCartStore } from '@/stores/cart.store'
import type { CartItem as CartItemType } from '@/types/cart'

interface CartItemProps {
  item: CartItemType
}

export default function CartItem({ item }: CartItemProps) {
  const updateQty   = useCartStore((s) => s.updateQty)
  const removeItem  = useCartStore((s) => s.removeItem)

  // Pick a color from the first flavor's category — fallback to pink
  const accentColor = '#F2612F'

  const lineTotal = item.price * item.qty

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-4 p-4 bg-white border border-[#D4C9B5] rounded-[16px]"
    >
      {/* Color strip */}
      <div
        className="w-1 flex-shrink-0 rounded-full self-stretch"
        style={{ backgroundColor: accentColor }}
      />

      {/* Content */}
      <div className="flex-1 min-w-0 space-y-2">
        {/* Name + format */}
        <div>
          <h3 className="font-sans font-[800] text-sm text-[#191512] leading-tight">
            {item.name}
          </h3>
          <p className="font-sans text-xs text-[#191512]/75 mt-0.5">
            {item.formatName} · {item.scoopCount} scoop{item.scoopCount > 1 ? 's' : ''}
            {item.type === 'builder' && (
              <span className="ml-1.5 font-[800] text-[#F2612F] text-[10px] uppercase tracking-wider">
                Custom Build
              </span>
            )}
          </p>
        </div>

        {/* Toppings */}
        {item.toppingNames.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {item.toppingNames.map((name) => (
              <span
                key={name}
                className="font-sans text-[10px] font-[700] bg-[#F4ECDF] text-[#F2612F] px-1.5 py-0.5 rounded-[8px]"
              >
                + {name}
              </span>
            ))}
          </div>
        )}

        {/* Bottom row: qty + price */}
        <div className="flex items-center justify-between gap-3">
          {/* Qty stepper */}
          <div className="flex items-center gap-0 border border-[#D4C9B5] rounded-[10px] overflow-hidden">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              className="w-8 h-8 flex items-center justify-center text-[#191512]/70 hover:bg-[#EDE7DC] hover:text-[#F2612F] transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={12} strokeWidth={2.5} />
            </button>
            <span className="w-8 text-center font-sans font-[800] text-sm text-[#191512]">
              {item.qty}
            </span>
            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-[#191512]/70 hover:bg-[#EDE7DC] hover:text-[#F2612F] transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={12} strokeWidth={2.5} />
            </button>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            {item.qty > 1 && (
              <span className="font-sans text-xs text-[#191512]/60">
                {formatPrice(item.price)} × {item.qty}
              </span>
            )}
            <span className="font-sans font-[800] text-sm text-[#191512]">
              {formatPrice(lineTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Remove button */}
      <button
        onClick={() => removeItem(item.id)}
        className="self-start flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-[10px] text-[#191512]/70 hover:text-[#F2612F] hover:bg-[#F2612F]/8 transition-colors"
        aria-label={`Hapus ${item.name}`}
      >
        <Trash2 size={14} />
      </button>
    </motion.div>
  )
}
