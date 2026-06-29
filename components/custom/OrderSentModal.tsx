'use client'

// ============================================================
// SCOOPZZ! — Order Sent Modal (Custom Order)
// ============================================================

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, MessageCircle } from 'lucide-react'
import ScoopyMascot from '@/components/shared/ScoopyMascot'

interface OrderSentModalProps {
  isOpen: boolean
  onClose: () => void
  customerName: string
  customerPhone?: string
  orderType: string
}

export default function OrderSentModal({
  isOpen,
  onClose,
  customerName,
  customerPhone,
  orderType,
}: OrderSentModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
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
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 24 }}
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="w-full max-w-sm bg-white rounded-[16px] overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close */}
              <div className="flex justify-end p-3 pb-0">
                <button
                  onClick={onClose}
                  className="w-7 h-7 flex items-center justify-center rounded-full text-[#1A1A2E]/30 hover:text-[#FF3EA5] hover:bg-[#FF3EA5]/8 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 pb-6 flex flex-col items-center text-center gap-4">
                <ScoopyMascot pose="celebrate" size={100} animate />

                <div className="space-y-1">
                  <h2 className="font-display text-[36px] text-[#1A1A2E] leading-none">
                    NICE ONE!
                  </h2>
                  <p className="font-nunito text-sm text-[#1A1A2E]/60 leading-relaxed">
                    Permintaan <strong className="font-[800] text-[#1A1A2E]">{orderType}</strong> dari{' '}
                    <strong className="font-[800] text-[#1A1A2E]">{customerName}</strong> sudah kita terima!
                  </p>
                </div>

                <div className="w-full bg-[#F8F8F8] rounded-[10px] p-4 space-y-2 text-left">
                  <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40">
                    Langkah Selanjutnya
                  </p>
                  {[
                    { e: '📞', t: customerPhone ? `Kita hubungi kamu di ${customerPhone}` : 'Tim kita akan menghubungi kamu' },
                    { e: '📋', t: 'Diskusi detail, preferensi, dan harga final' },
                    { e: '✅', t: 'Konfirmasi + DP untuk lock tanggal' },
                  ].map((s) => (
                    <div key={s.e} className="flex items-start gap-2.5">
                      <span className="text-sm mt-0.5">{s.e}</span>
                      <p className="font-nunito text-xs text-[#1A1A2E]/60 leading-relaxed">{s.t}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <Link
                    href="/"
                    onClick={onClose}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-[5px] font-nunito font-[800] text-sm bg-[#FF3EA5] text-white hover:bg-[#e0348e] transition-colors"
                  >
                    <MessageCircle size={15} />
                    Kembali ke Beranda
                  </Link>
                  <a
                    href="https://instagram.com/scoopzz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-nunito font-[700] text-sm text-[#1A1A2E]/40 hover:text-[#FF3EA5] transition-colors"
                  >
                    Follow @scoopzz untuk update
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
