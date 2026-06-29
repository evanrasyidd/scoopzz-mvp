'use client'

// ============================================================
// SCOOPZZ! — Receipt Modal
// ============================================================

import { motion, AnimatePresence } from 'framer-motion'
import { Printer, X, RotateCcw } from 'lucide-react'
import { buildReceiptLines, printReceipt } from '@/lib/pos-utils'
import { formatPriceFull } from '@/lib/utils'
import type { ReceiptData } from '@/lib/pos-utils'

interface ReceiptModalProps {
  isOpen: boolean
  data: ReceiptData | null
  onClose: () => void
  onNewOrder: () => void
}

export default function ReceiptModal({
  isOpen,
  data,
  onClose,
  onNewOrder,
}: ReceiptModalProps) {
  if (!data) return null

  const lines = buildReceiptLines(data)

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
              initial={{ scale: 0.9, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 24 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="w-full max-w-xs bg-white rounded-[16px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="bg-[#3DFFC0] px-5 py-4 flex items-center justify-between">
                <div>
                  <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/60">
                    Pembayaran Berhasil
                  </p>
                  <p className="font-display text-[28px] text-[#1A1A2E] leading-none mt-0.5">
                    {formatPriceFull(data.total)}
                  </p>
                </div>
                <div className="text-4xl">✅</div>
              </div>

              {/* Receipt body */}
              <div className="px-5 py-4 font-mono text-xs space-y-0.5 border-b border-[#F0F0F0] max-h-[280px] overflow-y-auto">
                {/* Receipt header */}
                <div className="text-center mb-3">
                  <p className="font-display text-[20px] text-[#1A1A2E] leading-none tracking-widest">
                    SCOOPZZ!
                  </p>
                  <p className="text-[#1A1A2E]/40 text-[10px]">
                    Life's too short for boring ice cream.
                  </p>
                </div>

                {/* Lines */}
                {lines.map((line, i) => {
                  if (line.isDivider) {
                    return <div key={i} className="border-t border-dashed border-[#E0E0E0] my-1" />
                  }
                  return (
                    <div
                      key={i}
                      className={`flex justify-between gap-2 ${line.isBold ? 'font-bold text-[#1A1A2E]' : 'text-[#1A1A2E]/60'}`}
                    >
                      <span className="flex-1 truncate">{line.label}</span>
                      <span className="flex-shrink-0">{line.value}</span>
                    </div>
                  )
                })}

                {/* Change highlight */}
                {data.paymentMethod === 'cash' && (data.change ?? 0) > 0 && (
                  <div className="mt-2 p-2 bg-[#EDFFF9] rounded-[6px] flex justify-between items-center">
                    <span className="font-bold text-[#1A1A2E]">KEMBALIAN</span>
                    <span className="font-bold text-[#1A1A2E]">
                      {formatPriceFull(data.change ?? 0)}
                    </span>
                  </div>
                )}

                {/* Footer */}
                <div className="text-center pt-3 space-y-0.5">
                  <div className="border-t border-dashed border-[#E0E0E0] mb-2" />
                  <p className="text-[#1A1A2E]/40">Terima kasih sudah order!</p>
                  <p className="text-[#1A1A2E]/40">Follow @scoopzz 🍦</p>
                </div>
              </div>

              {/* Actions */}
              <div className="p-4 space-y-2">
                <button
                  onClick={() => printReceipt(data)}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-[5px] font-nunito font-[800] text-sm border-2 border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-colors"
                >
                  <Printer size={15} />
                  Print Struk
                </button>
                <button
                  onClick={() => { onNewOrder(); onClose() }}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-[5px] font-nunito font-[800] text-sm bg-[#FF3EA5] text-white hover:bg-[#e0348e] transition-colors"
                >
                  <RotateCcw size={14} />
                  Order Baru
                </button>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
