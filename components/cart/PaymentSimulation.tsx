'use client'

// ============================================================
// SCOOPZZ! — Payment Simulation
// ============================================================
// Simulates the "waiting for payment" experience per method, then
// auto-confirms after a short countdown. Pure front-end simulation
// for demo/portfolio purposes — no real payment gateway involved.

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, Landmark, Loader2, Wallet } from 'lucide-react'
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
    <div className="bg-white p-3 rounded-[14px] border border-[#D4C9B5] inline-block">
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
              className={cn('aspect-square', filled ? 'bg-[#191512]' : 'bg-transparent')}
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
        <h2 className="font-display text-[28px] sm:text-[32px] text-[#191512] leading-none">
          {method === 'cod' ? 'MENYIAPKAN ORDER' : 'MENUNGGU PEMBAYARAN'}
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          {formatPriceFull(total)}
        </p>
      </div>

      {/* QRIS */}
      {method === 'qris' && (
        <>
          <FakeQRCode seed={`scoopzz-${total}-${duration}`} />
          <p className="font-sans text-xs text-[#191512]/65 max-w-xs">
            Scan QR di atas pakai aplikasi e-wallet atau m-banking kamu.
          </p>
        </>
      )}

      {/* Transfer */}
      {method === 'transfer' && (
        <div className="bg-[#EDE7DC] rounded-[16px] p-5 w-full max-w-xs space-y-2">
          <p className="font-sans font-[700] text-xs text-[#191512]/70 uppercase tracking-widest">
            Transfer ke rekening
          </p>
          <div className="flex items-center justify-center gap-2">
            <Landmark size={18} className="text-[#F2612F]" />
            <span className="font-display text-[24px] text-[#191512]">
              BCA · 1234567890
            </span>
          </div>
          <p className="font-sans font-[800] text-sm text-[#191512]">
            a/n SCOOPZZ! Ice Cream
          </p>
          <button
            onClick={handleCopyAccount}
            className={cn(
              'inline-flex items-center gap-1.5 font-sans font-[700] text-xs px-3 py-1.5 rounded-[10px] border transition-colors',
              copied
                ? 'border-[#B9C849] bg-[#B9C849]/10 text-[#191512]'
                : 'border-[#D4C9B5] text-[#191512]/70 hover:border-[#F2612F] hover:text-[#F2612F]'
            )}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Disalin!' : 'Salin No. Rekening'}
          </button>
        </div>
      )}

      {/* COD */}
      {method === 'cod' && (
        <div className="bg-[#EDE7DC] rounded-[16px] p-5 w-full max-w-xs space-y-2">
          <Wallet size={22} className="text-[#F2612F]" />
          <p className="font-sans font-[700] text-sm text-[#191512]">
            Siapkan uang tunai pas
          </p>
          <p className="font-sans text-xs text-[#191512]/70">
            Bayar langsung saat pickup atau saat kurir mengantar pesanan kamu.
          </p>
        </div>
      )}

      {/* Progress / countdown */}
      <div className="w-full max-w-xs space-y-2">
        <div className="h-1.5 bg-[#EFE6D4] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#F2612F] rounded-full"
            initial={{ width: '0%' }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 1, ease: 'linear' }}
          />
        </div>
        <p className="flex items-center justify-center gap-1.5 font-sans font-[700] text-xs text-[#191512]/70">
          <Loader2 size={12} className="animate-spin" />
          {method === 'cod'
            ? `Menyiapkan order… ${secondsLeft}s`
            : `Mengecek status pembayaran… ${secondsLeft}s`}
        </p>
      </div>
    </div>
  )
}
