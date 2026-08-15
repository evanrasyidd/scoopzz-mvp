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
    <div className="flex flex-col h-full bg-white border-l border-[#D4C9B5]">
      {/* Cart header */}
      <div className="flex-shrink-0 px-4 py-3 border-b border-[#EFE6D4] flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <ShoppingBag size={15} className="text-[#F2612F]" />
          <span className="font-sans font-[800] text-sm text-[#191512]">
            Order
          </span>
          {itemCount > 0 && (
            <span className="font-sans font-[800] text-[11px] bg-[#F2612F] text-white w-5 h-5 rounded-full flex items-center justify-center leading-none">
              {itemCount > 9 ? '9+' : itemCount}
            </span>
          )}
        </div>
        {items.length > 0 && (
          <button
            onClick={onClear}
            className="font-sans font-[700] text-[11px] text-[#191512]/35 hover:text-[#F2612F] transition-colors"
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
              <ShoppingBag size={32} className="text-[#D4C9B5]" />
              <p className="font-sans text-sm text-[#191512]/65">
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
                className="flex items-start gap-2 p-2.5 rounded-[12px] bg-[#EDE7DC] border border-[#EFE6D4]"
              >
                {/* Content */}
                <div className="flex-1 min-w-0 space-y-1">
                  <p className="font-sans font-[700] text-xs text-[#191512] leading-tight truncate">
                    {item.name}
                  </p>
                  <p className="font-sans text-[10px] text-[#191512]/70">
                    {item.formatName}
                  </p>

                  {/* Qty controls */}
                  <div className="flex items-center gap-0 w-fit border border-[#D4C9B5] rounded-[10px] overflow-hidden bg-white">
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty - 1)}
                      className="w-7 h-6 flex items-center justify-center text-[#191512]/70 hover:bg-[#F2612F]/10 hover:text-[#F2612F] transition-colors"
                    >
                      <Minus size={10} strokeWidth={3} />
                    </button>
                    <span className="w-7 text-center font-sans font-[800] text-xs text-[#191512]">
                      {item.qty}
                    </span>
                    <button
                      onClick={() => onUpdateQty(item.id, item.qty + 1)}
                      className="w-7 h-6 flex items-center justify-center text-[#191512]/70 hover:bg-[#F2612F]/10 hover:text-[#F2612F] transition-colors"
                    >
                      <Plus size={10} strokeWidth={3} />
                    </button>
                  </div>
                </div>

                {/* Right — price + delete */}
                <div className="flex flex-col items-end gap-2 flex-shrink-0">
                  <button
                    onClick={() => onRemove(item.id)}
                    className="text-[#191512]/75 hover:text-[#F2612F] transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={12} />
                  </button>
                  <span className="font-sans font-[800] text-xs text-[#191512]">
                    {formatPrice(item.price * item.qty)}
                  </span>
                </div>
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      {/* Footer — total + checkout */}
      <div className="flex-shrink-0 border-t border-[#D4C9B5] p-3 space-y-2.5">
        {/* Subtotal */}
        <div className="flex justify-between items-center px-1">
          <span className="font-sans text-sm text-[#191512]/75">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})
          </span>
          <span className="font-sans font-[800] text-base text-[#191512]">
            {formatPriceFull(subtotal)}
          </span>
        </div>

        {/* Checkout button */}
        <button
          onClick={onCheckout}
          disabled={items.length === 0}
          className={cn(
            'w-full py-3.5 rounded-[10px] font-sans font-[800] text-sm transition-colors',
            items.length === 0
              ? 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
              : 'bg-[#F2612F] text-white hover:bg-[#D1541D] active:bg-[#B9471A]'
          )}
        >
          Checkout · {formatPrice(subtotal)}
        </button>
      </div>
    </div>
  )
}
