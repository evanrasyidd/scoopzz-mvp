'use client'

// ============================================================
// SCOOPZZ! — Mini Order Summary
// ============================================================
// Keeps order context visible during the info/payment-method/
// processing checkout steps, where the full CartSummary isn't
// shown. Prevents the page from feeling empty after leaving review.

import { ShoppingBag } from 'lucide-react'
import { formatPriceFull } from '@/lib/utils'
import type { CartItem } from '@/types/cart'

interface MiniOrderSummaryProps {
  items: CartItem[]
  subtotal: number
  deliveryFee: number
}

export default function MiniOrderSummary({
  items,
  subtotal,
  deliveryFee,
}: MiniOrderSummaryProps) {
  const itemCount = items.reduce((sum, i) => sum + i.qty, 0)
  const total = subtotal + deliveryFee

  return (
    <div className="bg-white border border-[#D4C9B5] rounded-[16px] overflow-hidden">
      <div className="px-4 py-3 border-b border-[#EFE6D4] flex items-center gap-2">
        <ShoppingBag size={14} className="text-[#F2612F]" />
        <span className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80">
          Ringkasan Order
        </span>
      </div>

      <div data-lenis-prevent className="px-4 py-3 space-y-1.5 max-h-[220px] overflow-y-auto scrollbar-thin">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between gap-2">
            <span className="font-sans text-xs text-[#191512]/80 truncate">
              {item.name} <span className="text-[#191512]/55">×{item.qty}</span>
            </span>
            <span className="font-sans font-[700] text-xs text-[#191512] flex-shrink-0">
              {formatPriceFull(item.price * item.qty)}
            </span>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-[#EFE6D4] space-y-1.5">
        <div className="flex justify-between">
          <span className="font-sans text-xs text-[#191512]/75">
            Subtotal ({itemCount} item)
          </span>
          <span className="font-sans font-[700] text-xs text-[#191512]">
            {formatPriceFull(subtotal)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-sans text-xs text-[#191512]/75">Ongkos Kirim</span>
          <span className="font-sans font-[700] text-xs text-[#191512]">
            {deliveryFee === 0 ? 'Gratis' : formatPriceFull(deliveryFee)}
          </span>
        </div>
        <div className="flex justify-between pt-1.5 border-t border-[#EDE7DC]">
          <span className="font-sans font-[800] text-sm text-[#191512]">Total</span>
          <span className="font-sans font-[800] text-sm text-[#F2612F]">
            {formatPriceFull(total)}
          </span>
        </div>
      </div>
    </div>
  )
}
