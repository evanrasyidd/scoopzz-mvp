'use client'

// ============================================================
// SCOOPZZ! — Delivery Toggle
// ============================================================

import { motion } from 'framer-motion'
import { Store, Bike } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DeliveryMode } from '@/types/order'

interface DeliveryToggleProps {
  value: DeliveryMode
  onChange: (mode: DeliveryMode) => void
}

const OPTIONS: { id: DeliveryMode; label: string; sub: string; icon: React.ReactNode }[] = [
  {
    id: 'pickup',
    label: 'Ambil Sendiri',
    sub: 'Siap ~15 menit',
    icon: <Store size={16} />,
  },
  {
    id: 'delivery',
    label: 'Diantar',
    sub: 'Via Gojek / Grab',
    icon: <Bike size={16} />,
  },
]

export default function DeliveryToggle({ value, onChange }: DeliveryToggleProps) {
  return (
    <div className="space-y-2">
      <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80">
        Mode Order
      </p>

      <div className="grid grid-cols-2 gap-2 p-1 bg-[#EDE7DC] rounded-[12px]">
        {OPTIONS.map((opt) => {
          const isActive = value === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className="relative flex items-center gap-2.5 px-4 py-3 rounded-[12px] transition-colors text-left"
              aria-pressed={isActive}
            >
              {/* Active bg */}
              {isActive && (
                <motion.div
                  layoutId="delivery-active"
                  className="absolute inset-0 bg-white rounded-[12px] shadow-sm border border-[#D4C9B5]"
                  transition={{ duration: 0.2 }}
                />
              )}

              <span className={cn(
                'relative z-10 transition-colors',
                isActive ? 'text-[#F2612F]' : 'text-[#191512]/60'
              )}>
                {opt.icon}
              </span>

              <div className="relative z-10">
                <p className={cn(
                  'font-sans font-[800] text-sm leading-none transition-colors',
                  isActive ? 'text-[#191512]' : 'text-[#191512]/75'
                )}>
                  {opt.label}
                </p>
                <p className="font-sans text-[11px] text-[#191512]/60 mt-0.5">
                  {opt.sub}
                </p>
              </div>
            </button>
          )
        })}
      </div>

      {value === 'delivery' && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-xs text-[#191512]/65 leading-relaxed"
        >
          Delivery area: Depok & sekitarnya. Ongkos kirim flat Rp 10K, sudah dihitung di total.
        </motion.p>
      )}
    </div>
  )
}
