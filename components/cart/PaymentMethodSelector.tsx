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
          className="flex items-center gap-1.5 font-nunito font-[700] text-xs text-[#1A1A2E]/40 hover:text-[#FF3EA5] transition-colors mb-2"
        >
          <ArrowLeft size={12} />
          Kembali
        </button>
        <h2 className="font-display text-[32px] sm:text-[38px] text-[#1A1A2E] leading-none">
          PILIH PEMBAYARAN
        </h2>
        <p className="font-nunito text-sm text-[#1A1A2E]/50">
          Total yang harus dibayar:{' '}
          <strong className="text-[#FF3EA5]">{formatPriceFull(total)}</strong>
        </p>
      </div>

      <div className="space-y-2.5">
        {METHODS.map((method) => (
          <motion.button
            key={method.id}
            onClick={() => onConfirm(method.id)}
            whileTap={{ scale: 0.98 }}
            className="w-full flex items-center gap-4 p-4 rounded-[12px] border-2 border-[#E0E0E0] bg-white hover:border-[#FF3EA5] hover:bg-[#FF3EA5]/3 transition-colors text-left group"
          >
            <div className="w-11 h-11 rounded-[10px] bg-[#FF3EA5]/10 text-[#FF3EA5] flex items-center justify-center flex-shrink-0 group-hover:bg-[#FF3EA5] group-hover:text-white transition-colors">
              {method.icon}
            </div>
            <div className="flex-1">
              <p className="font-nunito font-[800] text-sm text-[#1A1A2E]">
                {method.label}
              </p>
              <p className="font-nunito text-xs text-[#1A1A2E]/45 mt-0.5">
                {method.desc}
              </p>
            </div>
            <ArrowRight size={16} className="text-[#1A1A2E]/20 group-hover:text-[#FF3EA5] transition-colors flex-shrink-0" />
          </motion.button>
        ))}
      </div>

      <p className="font-nunito text-[11px] text-[#1A1A2E]/35 text-center">
        Ini adalah simulasi pembayaran untuk keperluan demo/portfolio.
      </p>
    </div>
  )
}
