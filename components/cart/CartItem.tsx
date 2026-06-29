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
  const accentColor = '#FF3EA5'

  const lineTotal = item.price * item.qty

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20, height: 0, marginBottom: 0 }}
      transition={{ duration: 0.25 }}
      className="flex gap-4 p-4 bg-white border border-[#E0E0E0] rounded-[12px]"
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
          <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E] leading-tight">
            {item.name}
          </h3>
          <p className="font-nunito text-xs text-[#1A1A2E]/50 mt-0.5">
            {item.formatName} · {item.scoopCount} scoop{item.scoopCount > 1 ? 's' : ''}
            {item.type === 'builder' && (
              <span className="ml-1.5 font-[800] text-[#FF3EA5] text-[10px] uppercase tracking-wider">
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
                className="font-nunito text-[10px] font-[700] bg-[#FFF0F8] text-[#FF3EA5] px-1.5 py-0.5 rounded-[3px]"
              >
                + {name}
              </span>
            ))}
          </div>
        )}

        {/* Bottom row: qty + price */}
        <div className="flex items-center justify-between gap-3">
          {/* Qty stepper */}
          <div className="flex items-center gap-0 border border-[#E0E0E0] rounded-[5px] overflow-hidden">
            <button
              onClick={() => updateQty(item.id, item.qty - 1)}
              className="w-8 h-8 flex items-center justify-center text-[#1A1A2E]/50 hover:bg-[#F5F5F5] hover:text-[#FF3EA5] transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus size={12} strokeWidth={2.5} />
            </button>
            <span className="w-8 text-center font-nunito font-[800] text-sm text-[#1A1A2E]">
              {item.qty}
            </span>
            <button
              onClick={() => updateQty(item.id, item.qty + 1)}
              className="w-8 h-8 flex items-center justify-center text-[#1A1A2E]/50 hover:bg-[#F5F5F5] hover:text-[#FF3EA5] transition-colors"
              aria-label="Increase quantity"
            >
              <Plus size={12} strokeWidth={2.5} />
            </button>
          </div>

          {/* Price */}
          <div className="flex items-center gap-3">
            {item.qty > 1 && (
              <span className="font-nunito text-xs text-[#1A1A2E]/40">
                {formatPrice(item.price)} × {item.qty}
              </span>
            )}
            <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">
              {formatPrice(lineTotal)}
            </span>
          </div>
        </div>
      </div>

      {/* Remove button */}
      <button
        onClick={() => removeItem(item.id)}
        className="self-start flex-shrink-0 w-7 h-7 flex items-center justify-center rounded-[5px] text-[#1A1A2E]/25 hover:text-[#FF3EA5] hover:bg-[#FF3EA5]/8 transition-colors"
        aria-label={`Remove ${item.name}`}
      >
        <Trash2 size={14} />
      </button>
    </motion.div>
  )
}
