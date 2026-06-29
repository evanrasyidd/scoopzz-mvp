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
              <div className="flex items-center justify-between px-5 py-4 bg-[#1A1A2E]">
                <div>
                  <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40">
                    Checkout
                  </p>
                  <p className="font-display text-[28px] text-[#FFE135] leading-none mt-0.5">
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
                  <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40">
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
                          'flex flex-col items-center gap-2 py-3.5 rounded-[10px] border-2 transition-colors',
                          method === opt.id
                            ? 'border-[#FF3EA5] bg-[#FF3EA5]/5 text-[#FF3EA5]'
                            : 'border-[#E0E0E0] bg-white text-[#1A1A2E]/50 hover:border-[#FF3EA5]/40'
                        )}
                      >
                        {opt.icon}
                        <span className="font-nunito font-[800] text-sm">{opt.label}</span>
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
                        <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40">
                          Uang Diterima
                        </p>
                        <div className="relative">
                          <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-nunito font-[700] text-sm text-[#1A1A2E]/40">
                            Rp
                          </span>
                          <input
                            type="tel"
                            inputMode="numeric"
                            value={amountStr ? parseInt(amountStr).toLocaleString('id-ID') : ''}
                            onChange={handleInput}
                            placeholder="0"
                            className="w-full pl-10 pr-4 py-3 rounded-[8px] border-2 border-[#E0E0E0] font-nunito font-[800] text-lg text-[#1A1A2E] focus:outline-none focus:border-[#FF3EA5] transition-colors"
                          />
                        </div>
                      </div>

                      {/* Quick denomination buttons */}
                      <div className="flex flex-wrap gap-1.5">
                        {CASH_DENOMINATIONS.map((d) => (
                          <button
                            key={d}
                            onClick={() => handleDenomination(d)}
                            className="font-nunito font-[800] text-xs px-3 py-1.5 rounded-[5px] bg-[#F5F5F5] text-[#1A1A2E] hover:bg-[#FF3EA5]/10 hover:text-[#FF3EA5] transition-colors border border-[#E8E8E8]"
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
                              'flex items-center justify-between px-4 py-3 rounded-[10px]',
                              sufficient
                                ? 'bg-[#EDFFF9] border border-[#3DFFC0]/40'
                                : 'bg-[#FFF0F0] border border-[#FF4444]/30'
                            )}
                          >
                            <span className="font-nunito font-[700] text-sm text-[#1A1A2E]/60">
                              {sufficient ? 'Kembalian' : 'Kurang'}
                            </span>
                            <span className={cn(
                              'font-nunito font-[800] text-lg',
                              sufficient ? 'text-[#1A1A2E]' : 'text-[#FF4444]'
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
                      className="bg-[#F8F8F8] rounded-[10px] p-4 space-y-1 text-center"
                    >
                      <p className="font-nunito font-[800] text-sm text-[#1A1A2E]">
                        Transfer ke:
                      </p>
                      <p className="font-display text-[22px] text-[#FF3EA5]">
                        BCA · 1234567890
                      </p>
                      <p className="font-nunito font-[800] text-sm text-[#1A1A2E]">
                        a/n Scoopzz Ice Cream
      </p>
                      <p className="font-nunito text-xs text-[#1A1A2E]/40 mt-2">
                        Konfirmasi transfer sebelum tap Proses.
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Order summary mini */}
                <div className="border-t border-[#F0F0F0] pt-3 space-y-1">
                  {items.map((item) => (
                    <div key={item.id} className="flex justify-between gap-2">
                      <span className="font-nunito text-xs text-[#1A1A2E]/55 truncate">
                        {item.name} ×{item.qty}
                      </span>
                      <span className="font-nunito font-[700] text-xs text-[#1A1A2E] flex-shrink-0">
                        {formatPrice(item.price * item.qty)}
                      </span>
                    </div>
                  ))}
                  <div className="flex justify-between gap-2 pt-1.5 border-t border-[#F8F8F8]">
                    <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">Total</span>
                    <span className="font-nunito font-[800] text-sm text-[#FF3EA5]">{formatPriceFull(total)}</span>
                  </div>
                </div>

                {/* Confirm button */}
                <button
                  onClick={handleConfirm}
                  disabled={!sufficient}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 py-3.5 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
                    sufficient
                      ? 'bg-[#FF3EA5] text-white hover:bg-[#e0348e]'
                      : 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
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
