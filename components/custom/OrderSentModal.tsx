'use client'

// ============================================================
// SCOOPZZ! — Order Sent Modal (Custom Order)
// ============================================================

import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { X, MessageCircle, Phone, ClipboardList, CheckCircle2 } from 'lucide-react'
import IceCreamArt from '@/components/shared/IceCreamArt'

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
                  className="w-7 h-7 flex items-center justify-center rounded-full text-[#191512]/75 hover:text-[#F2612F] hover:bg-[#F2612F]/8 transition-colors"
                >
                  <X size={14} />
                </button>
              </div>

              {/* Content */}
              <div className="px-6 pb-6 flex flex-col items-center text-center gap-4">
                <div className="w-28 h-28">
                  <IceCreamArt color="#E8557E" variant={2} />
                </div>

                <div className="space-y-1">
                  <h2 className="font-display text-[36px] text-[#191512] leading-none">
                    MANTAP!
                  </h2>
                  <p className="font-sans text-sm text-[#191512]/80 leading-relaxed">
                    Permintaan <strong className="font-[800] text-[#191512]">{orderType}</strong> dari{' '}
                    <strong className="font-[800] text-[#191512]">{customerName}</strong> sudah kita terima!
                  </p>
                </div>

                <div className="w-full bg-[#EDE7DC] rounded-[14px] p-4 space-y-2 text-left">
                  <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/70">
                    Langkah Selanjutnya
                  </p>
                  {[
                    { icon: <Phone size={14} />, t: customerPhone ? `Kita hubungi kamu di ${customerPhone}` : 'Tim kita akan menghubungi kamu' },
                    { icon: <ClipboardList size={14} />, t: 'Diskusi detail, preferensi, dan harga final' },
                    { icon: <CheckCircle2 size={14} />, t: 'Konfirmasi + DP untuk lock tanggal' },
                  ].map((s) => (
                    <div key={s.t} className="flex items-start gap-2.5">
                      <span className="text-[#F2612F] mt-0.5 flex-shrink-0">{s.icon}</span>
                      <p className="font-sans text-xs text-[#191512]/80 leading-relaxed">{s.t}</p>
                    </div>
                  ))}
                </div>

                <div className="flex flex-col gap-2 w-full">
                  <Link
                    href="/"
                    onClick={onClose}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-[10px] font-sans font-[800] text-sm bg-[#F2612F] text-white hover:bg-[#D1541D] transition-colors"
                  >
                    <MessageCircle size={15} />
                    Kembali ke Beranda
                  </Link>
                  <a
                    href="https://instagram.com/scoopzz"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-sans font-[700] text-sm text-[#191512]/60 hover:text-[#F2612F] transition-colors"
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
