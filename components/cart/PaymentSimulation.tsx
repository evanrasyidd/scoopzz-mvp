'use client'

// ============================================================
// SCOOPZZ! — Payment Simulation
// ============================================================
// Simulates the "waiting for payment" experience per method, then
// auto-confirms after a short countdown. Pure front-end simulation
// for demo/portfolio purposes — no real payment gateway involved.

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Landmark, Loader2 } from 'lucide-react'
import { cn, formatPriceFull, copyToClipboard } from '@/lib/utils'
import type { PaymentMethod } from '@/types/order'

interface PaymentSimulationProps {
  method: PaymentMethod
  total: number
  onComplete: () => void
}

const DURATION_SECONDS: Record<PaymentMethod, number> = {
  qris: 6,
  transfer: 6,
  cod: 3,
}

// ------------------------------------------------------------------
// Fake QR code — generated as a deterministic pseudo-random grid,
// purely decorative (not a real scannable code).
// ------------------------------------------------------------------

function FakeQRCode({ seed }: { seed: string }) {
  const size = 11
  let hash = 0
  for (let i = 0; i < seed.length; i++) hash = (hash * 31 + seed.charCodeAt(i)) >>> 0

  const cells: boolean[] = []
  let state = hash || 1
  for (let i = 0; i < size * size; i++) {
    // simple xorshift-ish PRNG for deterministic but varied pattern
    state ^= state << 13
    state ^= state >>> 17
    state ^= state << 5
    cells.push((state & 1) === 1)
  }

  return (
    <div className="bg-white p-3 rounded-[10px] border border-[#E0E0E0] inline-block">
      <div
        className="grid gap-[1.5px]"
        style={{ gridTemplateColumns: `repeat(${size}, 1fr)`, width: 160, height: 160 }}
      >
        {cells.map((on, i) => {
          // force corners "on" to mimic QR finder patterns
          const row = Math.floor(i / size)
          const col = i % size
          const isCorner =
            (row < 3 && col < 3) ||
            (row < 3 && col > size - 4) ||
            (row > size - 4 && col < 3)
          const filled = isCorner || on
          return (
            <div
              key={i}
              className={cn('aspect-square', filled ? 'bg-[#1A1A2E]' : 'bg-transparent')}
            />
          )
        })}
      </div>
    </div>
  )
}

export default function PaymentSimulation({
  method,
  total,
  onComplete,
}: PaymentSimulationProps) {
  const duration = DURATION_SECONDS[method]
  const [secondsLeft, setSecondsLeft] = useState(duration)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (secondsLeft <= 0) {
      onComplete()
      return
    }
    const t = setTimeout(() => setSecondsLeft((s) => s - 1), 1000)
    return () => clearTimeout(t)
  }, [secondsLeft, onComplete])

  const progress = ((duration - secondsLeft) / duration) * 100

  async function handleCopyAccount() {
    await copyToClipboard('1234567890')
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="flex flex-col items-center text-center gap-5 py-4">
      {/* Status label */}
      <div className="space-y-1">
        <h2 className="font-display text-[28px] sm:text-[32px] text-[#1A1A2E] leading-none">
          {method === 'cod' ? 'MENYIAPKAN ORDER' : 'MENUNGGU PEMBAYARAN'}
        </h2>
        <p className="font-nunito text-sm text-[#1A1A2E]/50">
          {formatPriceFull(total)}
        </p>
      </div>

      {/* QRIS */}
      {method === 'qris' && (
        <>
          <FakeQRCode seed={`scoopzz-${total}-${duration}`} />
          <p className="font-nunito text-xs text-[#1A1A2E]/45 max-w-xs">
            Scan QR di atas pakai aplikasi e-wallet atau m-banking kamu.
          </p>
        </>
      )}

      {/* Transfer */}
      {method === 'transfer' && (
        <div className="bg-[#F8F8F8] rounded-[12px] p-5 w-full max-w-xs space-y-2">
          <p className="font-nunito font-[700] text-xs text-[#1A1A2E]/45 uppercase tracking-widest">
            Transfer ke rekening
          </p>
          <div className="flex items-center justify-center gap-2">
            <Landmark size={18} className="text-[#FF3EA5]" />
            <span className="font-display text-[24px] text-[#1A1A2E]">
              BCA · 1234567890
            </span>
          </div>
          <p className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            a/n SCOOPZZ! Ice Cream
          </p>
          <button
            onClick={handleCopyAccount}
            className={cn(
              'inline-flex items-center gap-1.5 font-nunito font-[700] text-xs px-3 py-1.5 rounded-[5px] border transition-colors',
              copied
                ? 'border-[#3DFFC0] bg-[#3DFFC0]/10 text-[#1A1A2E]'
                : 'border-[#E0E0E0] text-[#1A1A2E]/50 hover:border-[#FF3EA5] hover:text-[#FF3EA5]'
            )}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Disalin!' : 'Salin No. Rekening'}
          </button>
        </div>
      )}

      {/* COD */}
      {method === 'cod' && (
        <div className="bg-[#F8F8F8] rounded-[12px] p-5 w-full max-w-xs space-y-2">
          <span className="text-3xl">💰</span>
          <p className="font-nunito font-[700] text-sm text-[#1A1A2E]">
            Siapkan uang tunai pas
          </p>
          <p className="font-nunito text-xs text-[#1A1A2E]/45">
            Bayar langsung saat pickup atau saat kurir mengantar pesanan kamu.
          </p>
        </div>
      )}

      {/* Progress / countdown */}
      <div className="w-full max-w-xs space-y-2">
        <div className="h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#FF3EA5] rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'linear' }}
          />
        </div>
        <p className="flex items-center justify-center gap-1.5 font-nunito font-[700] text-xs text-[#1A1A2E]/45">
          <Loader2 size={12} className="animate-spin" />
          {method === 'cod'
            ? `Menyiapkan order… ${secondsLeft}s`
            : `Mengecek status pembayaran… ${secondsLeft}s`}
        </p>
      </div>
    </div>
  )
}
