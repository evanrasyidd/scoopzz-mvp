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
    <div className="bg-white border border-[#D4C9B5] rounded-[16px] overflow-hidden">
      {/* Notes */}
      <div className="p-4 border-b border-[#EFE6D4] space-y-2">
        <label
          htmlFor="order-notes"
          className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80"
        >
          Catatan
          <span className="ml-1.5 font-[400] normal-case tracking-normal text-[#191512]/75">
            (opsional)
          </span>
        </label>
        <textarea
          id="order-notes"
          value={notes}
          onChange={(e) => onNotesChange(e.target.value)}
          rows={3}
          placeholder="Alergi, preferensi khusus, atau pesan buat kita…"
          className={cn(
            'w-full resize-none rounded-[12px] px-3.5 py-2.5',
            'font-sans text-sm text-[#191512]',
            'bg-[#EDE7DC] border border-[#D4C9B5]',
            'placeholder:text-[#191512]/45',
            'focus:outline-none focus:border-[#F2612F] focus:ring-1 focus:ring-[#F2612F]/20',
            'transition-colors'
          )}
        />
      </div>

      {/* Totals */}
      <div className="p-4 space-y-2.5">
        <div className="flex justify-between items-center">
          <span className="font-sans text-sm text-[#191512]/80">
            Subtotal ({itemCount} item)
          </span>
          <span className="font-sans font-[700] text-sm text-[#191512]">
            {formatPriceFull(subtotal)}
          </span>
        </div>

        <div className="flex justify-between items-center">
          <span className="font-sans text-sm text-[#191512]/80">
            Ongkos Kirim
          </span>
          <span className={cn(
            'font-sans font-[700] text-sm',
            deliveryFee === 0 ? 'text-[#B9C849]' : 'text-[#191512]'
          )}>
            {deliveryFee === 0 ? 'Gratis (Pickup)' : formatPriceFull(deliveryFee)}
          </span>
        </div>

        <div className="h-px bg-[#EFE6D4]" />

        <div className="flex justify-between items-center">
          <span className="font-sans font-[800] text-base text-[#191512]">
            Total
          </span>
          <span className="font-sans font-[800] text-xl text-[#F2612F]">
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
            'w-full py-3.5 rounded-[10px] font-sans font-[800] text-sm transition-colors',
            isCheckoutDisabled
              ? 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
              : 'bg-[#F2612F] text-white hover:bg-[#D1541D]'
          )}
        >
          Lanjut ke Pembayaran →
        </button>
        <p className="font-sans text-[11px] text-[#191512]/55 text-center mt-2">
          Isi data diri, lalu pilih metode pembayaran.
        </p>
      </div>
    </div>
  )
}
