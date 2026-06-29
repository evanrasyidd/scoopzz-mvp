'use client'

// ============================================================
// SCOOPZZ! — POS Header
// ============================================================

import { useState, useEffect } from 'react'
import { Clock, ShoppingBag, Wifi } from 'lucide-react'
import { formatPrice } from '@/lib/utils'

interface POSHeaderProps {
  itemCount: number
  subtotal: number
}

export default function POSHeader({ itemCount, subtotal }: POSHeaderProps) {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')

  useEffect(() => {
    function tick() {
      const now = new Date()
      setTime(now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' }))
      setDate(now.toLocaleDateString('id-ID', { weekday: 'long', day: 'numeric', month: 'long' }))
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return (
    <header className="bg-[#1A1A2E] border-b border-white/10 px-4 sm:px-6 h-14 flex items-center justify-between gap-4 flex-shrink-0">
      {/* Left — brand + date */}
      <div className="flex items-center gap-4">
        <span className="font-display text-[22px] text-[#FFE135] leading-none">
          SCOOPZZ!
        </span>
        <span className="hidden sm:inline font-nunito font-[800] text-[10px] uppercase tracking-widest text-[#FF3EA5] border border-[#FF3EA5]/30 px-2 py-0.5 rounded-[3px]">
          POS
        </span>
        <span className="hidden md:inline font-nunito text-xs text-white/35">
          {date}
        </span>
      </div>

      {/* Center — clock */}
      <div className="flex items-center gap-1.5">
        <Clock size={13} className="text-white/30" />
        <span className="font-nunito font-[800] text-sm text-white tabular-nums">
          {time}
        </span>
      </div>

      {/* Right — cart summary */}
      <div className="flex items-center gap-3">
        {itemCount > 0 && (
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1.5 bg-[#FF3EA5]/15 px-3 py-1.5 rounded-[5px]">
              <ShoppingBag size={13} className="text-[#FF3EA5]" />
              <span className="font-nunito font-[800] text-xs text-[#FF3EA5]">
                {itemCount} · {formatPrice(subtotal)}
              </span>
            </div>
          </div>
        )}
        <div className="flex items-center gap-1 text-[#3DFFC0]/60">
          <Wifi size={13} />
          <span className="font-nunito text-[10px]">Online</span>
        </div>
      </div>
    </header>
  )
}
