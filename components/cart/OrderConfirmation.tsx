'use client'

// ============================================================
// SCOOPZZ! — Order Confirmation (Receipt)
// ============================================================

import { motion } from 'framer-motion'
import Link from 'next/link'
import { Landmark, QrCode, Wallet, Clock, Store, Bike } from 'lucide-react'
import IceCreamArt from '@/components/shared/IceCreamArt'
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
      {/* Celebrate art */}
      <motion.div variants={staggerItem}>
        <div className="w-32 h-32">
          <IceCreamArt color="#F2612F" variant={0} />
        </div>
      </motion.div>

      {/* Heading */}
      <motion.div variants={staggerItem} className="space-y-2">
        <h2 className="font-display text-[44px] sm:text-[52px] text-[#191512] leading-none">
          PEMBAYARAN BERHASIL!
        </h2>
        <p className="font-sans text-[#191512]/80 text-base max-w-sm leading-relaxed">
          Terima kasih, {customerName}! Order kamu sudah masuk ke dapur kita.
        </p>
      </motion.div>

      {/* Receipt card */}
      <motion.div
        variants={staggerItem}
        className="w-full max-w-sm bg-white border-2 border-[#D4C9B5] rounded-[16px] overflow-hidden text-left"
      >
        {/* Header */}
        <div className="bg-[#191512] px-5 py-4 flex items-center justify-between">
          <div>
            <p className="font-sans font-[800] text-[10px] uppercase tracking-widest text-white/40">
              Kode Order
            </p>
            <p className="font-display text-[26px] text-[#E7C44D] leading-none tracking-wider">
              {orderCode}
            </p>
          </div>
          <span className="font-sans font-[800] text-[10px] uppercase tracking-widest bg-[#B9C849]/20 text-[#B9C849] px-2.5 py-1 rounded-[99px]">
            Lunas
          </span>
        </div>

        {/* Items */}
        <div className="px-5 py-4 space-y-2 border-b border-[#EFE6D4]">
          {items.map((item) => (
            <div key={item.id} className="flex justify-between gap-3">
              <div className="min-w-0">
                <p className="font-sans font-[700] text-sm text-[#191512] truncate">
                  {item.name} <span className="text-[#191512]/60">×{item.qty}</span>
                </p>
                <p className="font-sans text-[11px] text-[#191512]/60">
                  {item.formatName} · {item.scoopCount} scoop
                </p>
              </div>
              <span className="font-sans font-[700] text-sm text-[#191512] flex-shrink-0">
                {formatPrice(item.price * item.qty)}
              </span>
            </div>
          ))}
        </div>

        {/* Meta */}
        <div className="px-5 py-4 space-y-2 border-b border-[#EFE6D4]">
          <div className="flex justify-between">
            <span className="font-sans text-xs text-[#191512]/75">Metode Bayar</span>
            <span className="flex items-center gap-1.5 font-sans font-[700] text-xs text-[#191512]">
              {methodInfo.icon}
              {methodInfo.label}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="font-sans text-xs text-[#191512]/75">Mode Order</span>
            <span className="flex items-center gap-1.5 font-sans font-[700] text-xs text-[#191512]">
              {deliveryMode === 'pickup' ? <Store size={13} /> : <Bike size={13} />}
              {deliveryMode === 'pickup' ? 'Pickup' : 'Delivery'}
            </span>
          </div>
        </div>

        {/* Total */}
        <div className="px-5 py-4 flex justify-between items-center">
          <span className="font-sans font-[800] text-sm text-[#191512]">Total Dibayar</span>
          <span className="font-display text-[26px] text-[#F2612F]">
            {formatPriceFull(total)}
          </span>
        </div>
      </motion.div>

      {/* What's next */}
      <motion.div
        variants={staggerItem}
        className="bg-[#FFF8EC] border border-[#E7C44D]/50 rounded-[16px] p-4 w-full max-w-sm flex items-start gap-3 text-left"
      >
        <Clock size={16} className="text-[#C4783C] mt-0.5 flex-shrink-0" />
        <p className="font-sans text-xs text-[#191512]/80 leading-relaxed">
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
