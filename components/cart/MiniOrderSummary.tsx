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
    <div className="bg-white border border-[#E0E0E0] rounded-[12px] overflow-hidden">
      <div className="px-4 py-3 border-b border-[#F0F0F0] flex items-center gap-2">
        <ShoppingBag size={14} className="text-[#FF3EA5]" />
        <span className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
          Ringkasan Order
        </span>
      </div>

      <div className="px-4 py-3 space-y-1.5 max-h-[220px] overflow-y-auto">
        {items.map((item) => (
          <div key={item.id} className="flex justify-between gap-2">
            <span className="font-nunito text-xs text-[#1A1A2E]/60 truncate">
              {item.name} <span className="text-[#1A1A2E]/35">×{item.qty}</span>
            </span>
            <span className="font-nunito font-[700] text-xs text-[#1A1A2E] flex-shrink-0">
              {formatPriceFull(item.price * item.qty)}
            </span>
          </div>
        ))}
      </div>

      <div className="px-4 py-3 border-t border-[#F0F0F0] space-y-1.5">
        <div className="flex justify-between">
          <span className="font-nunito text-xs text-[#1A1A2E]/50">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})
          </span>
          <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">
            {formatPriceFull(subtotal)}
          </span>
        </div>
        <div className="flex justify-between">
          <span className="font-nunito text-xs text-[#1A1A2E]/50">Ongkos Kirim</span>
          <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">
            {deliveryFee === 0 ? 'Gratis' : formatPriceFull(deliveryFee)}
          </span>
        </div>
        <div className="flex justify-between pt-1.5 border-t border-[#F5F5F5]">
          <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">Total</span>
          <span className="font-nunito font-[800] text-sm text-[#FF3EA5]">
            {formatPriceFull(total)}
          </span>
        </div>
      </div>
    </div>
  )
}
