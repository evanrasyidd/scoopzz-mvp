'use client'

// ============================================================
// SCOOPZZ! — POS Cart Panel
// ============================================================

import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react'
import { cn, formatPrice, formatPriceFull } from '@/lib/utils'
import type { CartItem } from '@/types/cart'

interface POSCartProps {
  items: CartItem[]
  onUpdateQty: (id: string, qty: number) => void
  onRemove: (id: string) => void
  onClear: () => void
  onCheckout: () => void
}

export default function POSCart({
  items,
  onUpdateQty,
  onRemove,
  onClear,
  onCheckout,
}: POSCartProps) {
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const itemCount = items.reduce((s, i) => s + i.qty, 0)

  return (
    <div className="flex flex-col h-full bg-white border-l border-[#E0E0E0]">
      {/* Cart header */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-[#F0F0F0] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShoppingBag size={15} className="text-[#FF3EA5]" />
          <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            Order
          </span>
          {itemCount > 0 && (
            <span className="font-nunito font-[800] text-[11px] bg-[#FF3EA5] text-white w-5 h-5 rounded-full flex items-center justify-center leading-none">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            onClick={onClear}
            className="font-nunito font-[700] text-[11px] text-[#1A1A2E]/35 hover:text-[#FF3EA5] transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Items list */}
      <div className="flex-1 overflow-y-auto px-3 py-2 space-y-1.5">
        <AnimatePresence mode="popLayout" initial={false}>
          {items.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center h-full gap-3 py-16 text-center"
            >
              <ShoppingBag size={32} className="text-[#E0E0E0]" />
              <p className="font-nunito text-sm text-[#1A1A2E]/30">
                Tap a product to add
              </p>
            </motion.div>
          ) : (
            items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16, height: 0, marginBottom: 0 }}
                transition={{ duration: 0.18 }}
                className="flex items-start gap-2 p-2.5 rounded-[8px] bg-[#FAFAFA] border border-[#F0F0F0]"
              >
                {/* Content */}
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="font-nunito font-[700] text-xs text-[#1A1A2E] leading-tight truncate">
                    {item.name}
                  </p>
                  <p className="font-nunito text-[10px] text-[#1A1A2E]/40">
                    {item.formatName}
                  </p>

                  {/* Qty controls */}
                  <div className="flex items-center gap-0 w-fit border border-[#E0E0E0] rounded-[5px] overflow-hidden bg-white">
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="w-7 h-6 flex items-center justify-center text-[#1A1A2E]/40 hover:bg-[#FF3EA5]/10 hover:text-[#FF3EA5] transition-colors"
                    >
                      <Minus size={10} strokeWidth={3} />
                    </button>
                    <span className="w-7 text-center font-nunito font-[800] text-xs text-[#1A1A2E]">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="w-7 h-6 flex items-center justify-center text-[#1A1A2E]/40 hover:bg-[#FF3EA5]/10 hover:text-[#FF3EA5] transition-colors"
                    >
                      <Plus size={10} strokeWidth={3} />
                    </button>
                  </div>
                </div>

                {/* Right — price + delete */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-[#1A1A2E]/20 hover:text-[#FF3EA5] transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={12} />
                  </button>
                  <span className="font-nunito font-[800] text-xs text-[#1A1A2E]">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer — total + checkout */}
      <div className="flex-shrink-0 border-t border-[#E0E0E0] p-3 space-y-2.5">
        {/* Subtotal */}
        <div className="flex justify-between items-center px-1">
          <span className="font-nunito text-sm text-[#1A1A2E]/50">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})
          </span>
          <span className="font-nunito font-[800] text-base text-[#1A1A2E]">
            {formatPriceFull(subtotal)}
          </span>
        </div>

        {/* Checkout button */}
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className={cn(
            'w-full py-3.5 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
            items.length === 0
              ? 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
              : 'bg-[#FF3EA5] text-white hover:bg-[#e0348e] active:bg-[#c52e7a]'
          )}
        >
          Checkout · {formatPrice(subtotal)}
        </button>
      </div>
    </div>
  )
}
