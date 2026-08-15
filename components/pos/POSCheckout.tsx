'use client'

// ============================================================
// SCOOPZZ! — POS Checkout Modal
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Banknote, Smartphone, Check } from 'lucide-react'
import { cn, formatPrice, formatPriceFull } from '@/lib/utils'
import {
  calcChange,
  isPaymentSufficient,
  CASH_DENOMINATIONS,
} from '@/lib/pos-utils'
import type { CartItem } from '@/types/cart'

interface POSCheckoutProps {
  isOpen: boolean
  items: CartItem[]
  total: number
  onClose: () => void
  onConfirm: (payload: {
    paymentMethod: 'cash' | 'transfer'
    amountPaid?: number
    change?: number
  }) => void
}

export default function POSCheckout({
  isOpen,
  items,
  total,
  onClose,
  onConfirm,
}: POSCheckoutProps) {
  const [method, setMethod]     = useState<'cash' | 'transfer'>('cash')
  const [amountStr, setAmountStr] = useState('')

  const amountPaid = parseInt(amountStr.replace(/\D/g, '') || '0', 10)
  const change     = calcChange(amountPaid, total)
  const sufficient = method === 'transfer' || isPaymentSufficient(amountPaid, total)

  function handleDenomination(denom: number) {
    // Round up to cover total
    const needed = denom >= total ? denom : Math.ceil(total / denom) * denom
    setAmountStr(needed.toString())
  }

  function handleConfirm() {
    if (!sufficient) return
    onConfirm({
      paymentMethod: method,
      amountPaid: method === 'cash' ? amountPaid : undefined,
      change: method === 'cash' ? change : undefined,
    })
  }

  // Format input display
  function handleInput(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value.replace(/\D/g, '')
    setAmountStr(raw)
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Modal */}
          <motion.div
            key="modal"
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              initial={{ scale: 0.94, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 20 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="w-full max-w-sm bg-white rounded-[16px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 bg-[#191512]">
                <div>
                  <p className="font-sans font-[800] text-xs uppercase tracking-widest text-white/40">
                    Checkout
                  </p>
                  <p className="font-display text-[28px] text-[#E7C44D] leading-none mt-0.5">
                    {formatPriceFull(total)}
                  </p>
                </div>
                <button
                  onClick={onClose}
                  className="w-8 h-8 flex items-center justify-center rounded-full bg-white/10 text-white/60 hover:bg-white/20 transition-colors"
                >
                  <X size={15} />
                </button>
              </div>

              <div className="p-5 space-y-5">
                {/* Payment method */}
                <div className="space-y-2">
                  <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/75">
                    Metode Bayar
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { id: 'cash' as const,     label: 'Tunai',    icon: <Banknote size={18} /> },
                      { id: 'transfer' as const, label: 'Transfer', icon: <Smartphone size={18} /> },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        onClick={() => setMethod(opt.id)}
                        className={cn(
                          'flex flex-col items-center gap-2 py-3.5 rounded-[14px] border-2 transition-colors',
                          method === opt.id
                            ? 'border-[#F2612F] bg-[#F2612F]/5 text-[#F2612F]'
                            : 'border-[#D4C9B5] bg-white text-[#191512]/75 hover:border-[#F2612F]/40'
                        )}
                      >
                        {opt.icon}
                        <span className="font-sans font-[800] text-sm">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Cash input */}
                <AnimatePresence mode="wait">
                  {method === 'cash' && (
                    <motion.div
                      key="cash"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-3"
                    >
                      {/* Amount input */}
                      <div className="space-y-1.5">
<p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/75">
                          Uang Diterima
                        </p>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-sans font-[700] text-sm text-[#191512]/75">
                            Rp
                          </span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            value={amountStr ? parseInt(amountStr).toLocaleString('id-ID') : ''}
                            onChange={handleInput}
                            placeholder="0"
                            className="w-full pl-10 pr-4 py-3 rounded-[12px] border-2 border-[#D4C9B5] font-sans font-[800] text-lg text-[#191512] focus:outline-none focus:border-[#F2612F] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Quick denomination buttons */}
                      <div className="flex flex-wrap gap-1.5">
                        {CASH_DENOMINATIONS.map((d) => (
                          <button
                            key={d}
                            onClick={() => handleDenomination(d)}
                            className="font-sans font-[800] text-xs px-3 py-1.5 rounded-[10px] bg-[#EDE7DC] text-[#191512] hover:bg-[#F2612F]/10 hover:text-[#F2612F] transition-colors border border-[#D4C9B5]"
                          >
                            {formatPrice(d)}
                          </button>
                        ))}
                      </div>

                      {/* Change display */}
                      <AnimatePresence>
                        {amountPaid > 0 && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className={cn(
                              'flex items-center justify-between px-4 py-3 rounded-[14px]',
                              sufficient
                                ? 'bg-[#E8EDD9] border border-[#B9C849]/40'
                                : 'bg-[#F7E4E1] border border-[#D6472B]/30'
                            )}
                          >
                            <span className="font-sans font-[700] text-sm text-[#191512]/60">
                              {sufficient ? 'Kembalian' : 'Kurang'}
                            </span>
                            <span className={cn(
                              'font-sans font-[800] text-lg',
                              sufficient ? 'text-[#191512]' : 'text-[#D6472B]'
                            )}>
                              {sufficient
                                ? formatPriceFull(change)
                                : formatPriceFull(total - amountPaid)
                              }
                            </span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.div>
                  )}

                  {method === 'transfer' && (
                    <motion.div
                      key="transfer"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="bg-[#EDE7DC] rounded-[14px] p-4 space-y-1 text-center"
                    >
                      <p className="font-sans font-[800] text-sm text-[#191512]">
                        Transfer ke:
                      </p>
                      <p className="font-display text-[22px] text-[#F2612F]">
                        BCA · 1234567890
                      </p>
                      <p className="font-sans font-[800] text-sm text-[#191512]">
                        a/n Scoopzz Ice Cream
      </p>
                      <p className="font-sans text-xs text-[#191512]/70 mt-2">
                        Konfirmasi transfer sebelum tap Proses.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Order summary mini */}
                <div className="border-t border-[#EFE6D4] pt-3 space-y-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="font-sans text-xs text-[#191512]/55 truncate">
                        {item.name} ×{item.qty}
                      </span>
                      <span className="font-sans font-[700] text-xs text-[#191512] flex-shrink-0">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 pt-1.5 border-t border-[#EDE7DC]">
                    <span className="font-sans font-[800] text-sm text-[#191512]">Total</span>
                    <span className="font-sans font-[800] text-sm text-[#F2612F]">{formatPriceFull(total)}</span>
                  </div>
                </div>

                {/* Confirm button */}
                <button
                  onClick={handleConfirm}
                  disabled={!sufficient}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 py-3.5 rounded-[10px] font-sans font-[800] text-sm transition-colors',
                    sufficient
                      ? 'bg-[#F2612F] text-white hover:bg-[#D1541D]'
                      : 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
                  )}
                >
                  <Check size={15} strokeWidth={3} />
                  Proses Pembayaran
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
