'use client'

// ============================================================
// SCOOPZZ! — Cart Summary
// ============================================================

import { cn, formatPrice, formatPriceFull } from '@/lib/utils'

interface CartSummaryProps {
  subtotal: number
  deliveryFee: number
  itemCount: number
  notes: string
  onNotesChange: (val: string) => void
  onCheckout: () => void
  isCheckoutDisabled?: boolean
}

export default function CartSummary({
  subtotal,
  deliveryFee,
  itemCount,
  notes,
  onNotesChange,
  onCheckout,
  isCheckoutDisabled = false,
}: CartSummaryProps) {
  const total = subtotal + deliveryFee

  return (
    <div className="bg-white border border-[#E0E0E0] rounded-[12px] overflow-hidden">
      {/* Notes */}
      <div className="p-4 border-b border-[#F0F0F0] space-y-2">
        <label
          htmlFor="order-notes"
          className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50"
        >
          Order Notes
          <span className="ml-1.5 font-[400] normal-case tracking-normal text-[#1A1A2E]/30">
            (optional)
          </span>
        </label>
        <textarea
          id="order-notes"
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          rows={3}
          placeholder="Alergi, preferensi khusus, atau pesan buat kita…"
          className={cn(
            'w-full resize-none rounded-[8px] px-3.5 py-2.5',
            'font-nunito text-sm text-[#1A1A2E]',
            'bg-[#FAFAFA] border border-[#E8E8E8]',
            'placeholder:text-[#1A1A2E]/30',
            'focus:outline-none focus:border-[#FF3EA5] focus:ring-1 focus:ring-[#FF3EA5]/20',
            'transition-colors'
          )}
        />
      </div>

      {/* Totals */}
      <div className="p-4 space-y-2.5">
        <div className="flex justify-between items-center">
          <span className="font-nunito text-sm text-[#1A1A2E]/60">
            Subtotal ({itemCount} item{itemCount !== 1 ? 's' : ''})
          </span>
          <span className="font-nunito font-[700] text-sm text-[#1A1A2E]">
            {formatPriceFull(subtotal)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-nunito text-sm text-[#1A1A2E]/60">
            Ongkos Kirim
          </span>
          <span className={cn(
            'font-nunito font-[700] text-sm',
            deliveryFee === 0 ? 'text-[#3DFFC0]' : 'text-[#1A1A2E]'
          )}>
            {deliveryFee === 0 ? 'Gratis (Pickup)' : formatPriceFull(deliveryFee)}
          </span>
        </div>

        <div className="h-px bg-[#F0F0F0]" />

        <div className="flex justify-between items-center">
          <span className="font-nunito font-[800] text-base text-[#1A1A2E]">
            Total
          </span>
          <span className="font-nunito font-[800] text-xl text-[#FF3EA5]">
            {formatPrice(total)}
          </span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-4 pb-4">
        <button
          onClick={onCheckout}
          disabled={isCheckoutDisabled}
          className={cn(
            'w-full py-3.5 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
            isCheckoutDisabled
              ? 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
              : 'bg-[#FF3EA5] text-white hover:bg-[#e0348e]'
          )}
        >
          Lanjut ke Pembayaran →
        </button>
        <p className="font-nunito text-[11px] text-[#1A1A2E]/35 text-center mt-2">
          Isi data diri, lalu pilih metode pembayaran.
        </p>
      </div>
    </div>
  )
}
