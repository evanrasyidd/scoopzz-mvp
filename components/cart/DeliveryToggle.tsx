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
    label: 'Pickup',
    sub: 'Ready in ~15 min',
    icon: <Store size={16} />,
  },
  {
    id: 'delivery',
    label: 'Delivery',
    sub: 'Via Gojek / Grab',
    icon: <Bike size={16} />,
  },
]

export default function DeliveryToggle({ value, onChange }: DeliveryToggleProps) {
  return (
    <div className="space-y-2">
      <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
        Order Mode
      </p>

      <div className="grid grid-cols-2 gap-2 p-1 bg-[#F5F5F5] rounded-[8px]">
        {OPTIONS.map((opt) => {
          const isActive = value === opt.id
          return (
            <button
              key={opt.id}
              onClick={() => onChange(opt.id)}
              className="relative flex items-center gap-2.5 px-4 py-3 rounded-[6px] transition-colors text-left"
              aria-pressed={isActive}
            >
              {/* Active bg */}
              {isActive && (
                <motion.div
                  layoutId="delivery-active"
                  className="absolute inset-0 bg-white rounded-[6px] shadow-sm border border-[#E0E0E0]"
                  transition={{ duration: 0.2 }}
                />
              )}

              <span className={cn(
                'relative z-10 transition-colors',
                isActive ? 'text-[#FF3EA5]' : 'text-[#1A1A2E]/40'
              )}>
                {opt.icon}
              </span>

              <div className="relative z-10">
                <p className={cn(
                  'font-nunito font-[800] text-sm leading-none transition-colors',
                  isActive ? 'text-[#1A1A2E]' : 'text-[#1A1A2E]/50'
                )}>
                  {opt.label}
                </p>
                <p className="font-nunito text-[11px] text-[#1A1A2E]/40 mt-0.5">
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
          className="font-nunito text-xs text-[#1A1A2E]/45 leading-relaxed"
        >
          Delivery area: Depok & sekitarnya. Ongkos kirim flat Rp 10K, sudah dihitung di total.
        </motion.p>
      )}
    </div>
  )
}
