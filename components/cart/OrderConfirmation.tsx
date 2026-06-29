'use client'

// ============================================================
// SCOOPZZ! — Order Confirmation (Receipt)
// ============================================================

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Landmark, QrCode, Wallet, Clock } from 'lucide-react'
import ScoopyMascot from '@/components/shared/ScoopyMascot'
import { staggerContainer, staggerItem, formatPriceFull, formatPrice } from '@/lib/utils'
import type { CartItem } from '@/types/cart'
import type { PaymentMethod, DeliveryMode } from '@/types/order'

interface OrderConfirmationProps {
  orderCode: string
  items: CartItem[]
  total: number
  paymentMethod: PaymentMethod
  deliveryMode: DeliveryMode
  customerName: string
  onNewOrder: () => void
}

const METHOD_LABELS: Record<PaymentMethod, { label: string; icon: React.ReactNode }> = {
  qris:     { label: 'QRIS',           icon: <QrCode size={14} /> },
  transfer: { label: 'Transfer Bank',  icon: <Landmark size={14} /> },
  cod:      { label: 'Bayar di Tempat', icon: <Wallet size={14} /> },
}

export default function OrderConfirmation({
  orderCode,
  items,
  total,
  paymentMethod,
  deliveryMode,
  customerName,
  onNewOrder,
}: OrderConfirmationProps) {
  const methodInfo = METHOD_LABELS[paymentMethod]

  return (
    <motion.div
      variants={staggerContainer}
      initial="initial"
      animate="animate"
      className="flex flex-col items-center text-center gap-6 py-12 px-4"
    >
      {/* Scoopy celebrate */}
      <motion.div variants={staggerItem}>
        <ScoopyMascot pose="celebrate" size={130} animate />
      </motion.div>

      {/* Heading */}
      <motion.div variants={staggerItem} className="space-y-2">
        <h2 className="font-display text-[44px] sm:text-[52px] text-[#1A1A2E] leading-none">
          PEMBAYARAN BERHASIL!
        </h2>
        <p className="font-nunito text-[#1A1A2E]/60 text-base max-w-sm leading-relaxed">
          Terima kasih, {customerName}! Order kamu sudah masuk ke dapur kita.
        </p>
      </motion.div>

      {/* Receipt card */}
      <motion.div
        variants={staggerItem}
        className="w-full max-w-sm bg-white border-2 border-[#E0E0E0] rounded-[16px] overflow-hidden text-left"
      >
        {/* Header */}
        <div className="bg-[#1A1A2E] px-5 py-4 flex items-center justify-between">
          <div>
            <p className="font-nunito font-[800] text-[10px] uppercase tracking-widest text-white/40">
              Kode Order
            </p>
            <p className="font-display text-[26px] text-[#FFE135] leading-none tracking-wider">
              {orderCode}
            </p>
          </div>
          <span className="font-nunito font-[800] text-[10px] uppercase tracking-widest bg-[#3DFFC0]/20 text-[#3DFFC0] px-2.5 py-1 rounded-[99px]">
            Lunas
          </span>
        </div>

        {/* Items */}
        <div className="px-5 py-4 space-y-2 border-b border-[#F0F0F0]">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3">
              <div className="min-w-0">
                <p className="font-nunito font-[700] text-sm text-[#1A1A2E] truncate">
                  {item.name} <span className="text-[#1A1A2E]/40">×{item.qty}</span>
                </p>
                <p className="font-nunito text-[11px] text-[#1A1A2E]/40">
                  {item.formatName} · {item.scoopCount} scoop{item.scoopCount > 1 ? 's' : ''}
                </p>
              </div>
              <span className="font-nunito font-[700] text-sm text-[#1A1A2E] flex-shrink-0">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        {/* Meta */}
        <div className="px-5 py-4 space-y-2 border-b border-[#F0F0F0]">
          <div className="flex justify-between">
            <span className="font-nunito text-xs text-[#1A1A2E]/50">Metode Bayar</span>
            <span className="flex items-center gap-1.5 font-nunito font-[700] text-xs text-[#1A1A2E]">
              {methodInfo.icon}
              {methodInfo.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-nunito text-xs text-[#1A1A2E]/50">Mode Order</span>
            <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">
              {deliveryMode === 'pickup' ? '🏪 Pickup' : '🛵 Delivery'}
            </span>
          </div>
        </div>

        {/* Total */}
        <div className="px-5 py-4 flex justify-between items-center">
          <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">Total Dibayar</span>
          <span className="font-display text-[26px] text-[#FF3EA5]">
            {formatPriceFull(total)}
          </span>
        </div>
      </motion.div>

      {/* What's next */}
      <motion.div
        variants={staggerItem}
        className="bg-[#FFF8EC] border border-[#FFE135]/50 rounded-[12px] p-4 w-full max-w-sm flex items-start gap-3 text-left"
      >
        <Clock size={16} className="text-[#FF8C42] mt-0.5 flex-shrink-0" />
        <p className="font-nunito text-xs text-[#1A1A2E]/65 leading-relaxed">
          {deliveryMode === 'pickup'
            ? 'Pesanan kamu sedang disiapkan, siap diambil dalam ~15 menit.'
            : 'Pesanan kamu sedang disiapkan dan akan segera dikirim. Estimasi tiba 30–45 menit.'}
        </p>
      </motion.div>

      {/* CTAs */}
      <motion.div variants={staggerItem} className="flex flex-col sm:flex-row gap-3 w-full max-w-sm">
        <button onClick={onNewOrder} className="flex-1 btn-primary py-3 text-sm">
          Order Lagi
        </button>
        <Link href="/menu" className="flex-1 flex items-center justify-center btn-secondary py-3 text-sm">
          Lihat Menu
        </Link>
      </motion.div>
    </motion.div>
  )
}
