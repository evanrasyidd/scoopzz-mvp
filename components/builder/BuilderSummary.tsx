'use client'

// ============================================================
// SCOOPZZ! — Builder Summary (sticky sidebar)
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, ChevronRight, Check, X } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { cn, formatPrice } from '@/lib/utils'
import { SCOOP_PRICES } from '@/types/product'
import { FORMAT_MAP } from '@/data/formats'
import { getFlavorById } from '@/data/flavors'
import { getToppingsByIds } from '@/data/toppings'
import type { FormatId, ScoopCount } from '@/types/product'
import type { BuilderStep } from '@/stores/builder.store'

interface BuilderSummaryProps {
  currentStep: BuilderStep
  format: FormatId | null
  scoopCount: ScoopCount
  flavors: string[]
  toppings: string[]
  price: number
  canProceed: boolean
  isStepComplete: (step: BuilderStep) => boolean
  onNext: () => void
  onAddToCart: () => boolean
}

export default function BuilderSummary({
  currentStep,
  format,
  scoopCount,
  flavors,
  toppings,
  price,
  canProceed,
  isStepComplete,
  onNext,
  onAddToCart,
}: BuilderSummaryProps) {
  const [added, setAdded] = useState(false)
  const router = useRouter()

  const formatData = format ? FORMAT_MAP[format] : null
  const scoopPrice = SCOOP_PRICES[scoopCount]
  const formatPriceAdd = formatData?.basePriceAdd ?? 0
  const toppingItems = getToppingsByIds(toppings)
  const toppingTotal = toppingItems.reduce((s, t) => s + t.price, 0)

  const filledFlavors = flavors.filter(Boolean)
  const isReadyToAdd = isStepComplete(1) && isStepComplete(2) && isStepComplete(3)

  function handleAddToCart() {
    const success = onAddToCart()
    if (success) {
      setAdded(true)
      setTimeout(() => {
        setAdded(false)
        router.push('/cart')
      }, 1200)
    }
  }

  return (
    <div className="bg-white border border-[#D4C9B5] rounded-[16px] overflow-hidden sticky top-20">
      {/* Header */}
      <div className="bg-[#191512] px-5 py-4">
        <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#F2612F]">
          Racikan Kamu
        </p>
        <motion.p
          key={price}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-display text-[40px] text-[#E7C44D] leading-none mt-1"
        >
          {formatPrice(price)}
        </motion.p>
      </div>

      {/* Build details */}
      <div className="px-5 py-4 space-y-3 border-b border-[#EFE6D4]">
        {/* Format */}
        <SummaryRow
          label="Format"
          value={formatData?.name ?? '—'}
          extra={formatPriceAdd > 0 ? `+${formatPrice(formatPriceAdd)}` : 'Termasuk'}
          done={!!format}
        />

        {/* Scoop count */}
        <SummaryRow
          label="Scoop"
          value={`${scoopCount} scoop`}
          extra={formatPrice(scoopPrice)}
          done={true}
        />

        {/* Flavors */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-sans font-[700] text-xs text-[#191512]/80 uppercase tracking-wider">
              Rasa
            </span>
            {filledFlavors.length < scoopCount && (
              <span className="font-sans font-[700] text-[10px] text-[#F2612F]">
                kurang {scoopCount - filledFlavors.length} lagi
              </span>
            )}
          </div>
          <div className="space-y-0.5">
            {Array.from({ length: scoopCount }, (_, i) => {
              const fid = flavors[i]
              const flavor = fid ? getFlavorById(fid) : null
              return (
                <div key={i} className="flex items-center gap-1.5">
                  <span className={cn(
                    'w-1.5 h-1.5 rounded-full flex-shrink-0',
                    flavor ? 'bg-[#B9C849]' : 'bg-[#D4C9B5]'
                  )} />
                  <span className="font-sans text-sm text-[#191512]">
                    {flavor?.name ?? (
                      <span className="italic text-[#191512]/60">Belum dipilih</span>
                    )}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Toppings */}
        {toppingItems.length > 0 && (
          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <span className="font-sans font-[700] text-xs text-[#191512]/80 uppercase tracking-wider">
                Topping
              </span>
              <span className="font-sans font-[800] text-xs text-[#191512]/80">
                +{formatPrice(toppingTotal)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {toppingItems.map((t) => (
                <span
                  key={t.id}
                  className="font-sans text-xs bg-[#F4ECDF] text-[#F2612F] px-2 py-0.5 rounded-[8px]"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price breakdown */}
      <div className="px-5 py-3 border-b border-[#EFE6D4] space-y-1.5">
        <div className="flex justify-between">
          <span className="font-sans text-xs text-[#191512]/75">Scoop</span>
          <span className="font-sans font-[700] text-xs text-[#191512]">{formatPrice(scoopPrice)}</span>
        </div>
        {formatPriceAdd > 0 && (
          <div className="flex justify-between">
            <span className="font-sans text-xs text-[#191512]/75">Format</span>
            <span className="font-sans font-[700] text-xs text-[#191512]">+{formatPrice(formatPriceAdd)}</span>
          </div>
        )}
        {toppingTotal > 0 && (
          <div className="flex justify-between">
            <span className="font-sans text-xs text-[#191512]/75">Topping</span>
            <span className="font-sans font-[700] text-xs text-[#191512]">+{formatPrice(toppingTotal)}</span>
          </div>
        )}
        <div className="flex justify-between pt-1.5 border-t border-[#EDE7DC]">
          <span className="font-sans font-[800] text-sm text-[#191512]">Total</span>
          <span className="font-sans font-[800] text-sm text-[#F2612F]">{formatPrice(price)}</span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 py-4 space-y-2">
        {currentStep < 4 ? (
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 rounded-[10px] font-sans font-[800] text-sm transition-colors',
              canProceed
                ? 'bg-[#F2612F] text-white hover:bg-[#D1541D]'
                : 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
            )}
          >
            Lanjut
            <ChevronRight size={15} />
          </button>
        ) : (
          <motion.button
            onClick={handleAddToCart}
            disabled={!isReadyToAdd || added}
            whileTap={isReadyToAdd ? { scale: 0.97 } : {}}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 rounded-[10px] font-sans font-[800] text-sm transition-colors',
              added
                ? 'bg-[#B9C849] text-[#191512]'
                : isReadyToAdd
                ? 'bg-[#F2612F] text-white hover:bg-[#D1541D]'
                : 'bg-[#EFE6D4] text-[#9E8D74] cursor-not-allowed'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'added' : 'add'}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                className="flex items-center gap-2"
              >
                {added ? (
                  <>
                    <Check size={15} strokeWidth={3} />
                    Ditambahkan! Ke keranjang…
                  </>
                ) : (
                  <>
                    <ShoppingBag size={15} />
                    Masuk Keranjang
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}

        {!isReadyToAdd && currentStep === 4 && (
          <p className="font-sans text-[11px] text-[#191512]/60 text-center">
            Lengkapi semua langkah dulu sebelum masuk keranjang.
          </p>
        )}
      </div>
    </div>
  )
}

function SummaryRow({
  label,
  value,
  extra,
  done,
}: {
  label: string
  value: string
  extra?: string
  done: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-2">
      <div className="flex items-center gap-1.5 min-w-0">
        <span className={cn(
          'w-3.5 h-3.5 rounded-full flex items-center justify-center flex-shrink-0',
          done ? 'bg-[#B9C849]' : 'bg-[#D4C9B5]'
        )}>
          {done && <Check size={8} strokeWidth={3} className="text-[#191512]" />}
        </span>
        <span className="font-sans font-[700] text-xs text-[#191512]/80 uppercase tracking-wider">
          {label}
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-right">
        <span className="font-sans font-[700] text-sm text-[#191512] truncate max-w-[100px]">
          {value}
        </span>
        {extra && (
          <span className="font-sans text-xs text-[#191512]/60 flex-shrink-0">
            {extra}
          </span>
        )}
      </div>
    </div>
  )
}
