'use client'

// ============================================================
// SCOOPZZ! — Payment Method Selector
// ============================================================

import { motion } from 'framer-motion'
import { QrCode, Landmark, Wallet, ArrowRight, ArrowLeft } from 'lucide-react'
import { formatPriceFull } from '@/lib/utils'
import type { PaymentMethod } from '@/types/order'

interface PaymentMethodSelectorProps {
  total: number
  onBack: () => void
  onConfirm: (method: PaymentMethod) => void
}

const METHODS: {
  id: PaymentMethod
  label: string
  desc: string
  icon: React.ReactNode
}[] = [
  {
    id: 'qris',
    label: 'QRIS',
    desc: 'Scan & bayar pakai e-wallet atau m-banking apapun',
    icon: <QrCode size={20} />,
  },
  {
    id: 'transfer',
    label: 'Transfer Bank',
    desc: 'Transfer manual ke rekening SCOOPZZ!',
    icon: <Landmark size={20} />,
  },
  {
    id: 'cod',
    label: 'Bayar di Tempat',
    desc: 'Cash saat pickup atau saat barang tiba (COD)',
    icon: <Wallet size={20} />,
  },
]

export default function PaymentMethodSelector({
  total,
  onBack,
  onConfirm,
}: PaymentMethodSelectorProps) {
  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <button
          onClick={onBack}
          className="flex items-center gap-1.5 font-sans font-[700] text-xs text-[#191512]/60 hover:text-[#F2612F] transition-colors mb-2"
        >
          <ArrowLeft size={12} />
          Kembali
        </button>
        <h2 className="font-display text-[32px] sm:text-[38px] text-[#191512] leading-none">
          PILIH PEMBAYARAN
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          Total yang harus dibayar:{' '}
          <strong className="text-[#F2612F]">{formatPriceFull(total)}</strong>
        </p>
      </div>

      <div className="space-y-2.5">
        {METHODS.map((method) => (
          <motion.button
            key={method.id}
            onClick={() => onConfirm(method.id)}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-4 p-4 rounded-[16px] border-2 border-[#D4C9B5] bg-white hover:border-[#F2612F] hover:bg-[#F2612F]/3 transition-colors text-left group"
          >
            <div className="w-11 h-11 rounded-[14px] bg-[#F2612F]/10 text-[#F2612F] flex items-center justify-center flex-shrink-0 group-hover:bg-[#F2612F] group-hover:text-white transition-colors">
              {method.icon}
            </div>
            <div className="flex-1">
              <p className="font-sans font-[800] text-sm text-[#191512]">
                {method.label}
              </p>
              <p className="font-sans text-xs text-[#191512]/65 mt-0.5">
                {method.desc}
              </p>
            </div>
            <ArrowRight size={16} className="text-[#191512]/70 group-hover:text-[#F2612F] transition-colors flex-shrink-0" />
          </motion.button>
        ))}
      </div>

      <p className="font-sans text-[11px] text-[#191512]/55 text-center">
        Ini adalah simulasi pembayaran untuk keperluan demo/portfolio.
      </p>
    </div>
  )
}
