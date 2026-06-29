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
    <div className="bg-white border border-[#E0E0E0] rounded-[12px] overflow-hidden sticky top-20">
      {/* Header */}
      <div className="bg-[#1A1A2E] px-5 py-4">
        <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#FF3EA5]">
          Your Build
        </p>
        <motion.p
          key={price}
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="font-display text-[40px] text-[#FFE135] leading-none mt-1"
        >
          {formatPrice(price)}
        </motion.p>
      </div>

      {/* Build details */}
      <div className="px-5 py-4 space-y-3 border-b border-[#F0F0F0]">
        {/* Format */}
        <SummaryRow
          label="Format"
          value={formatData?.name ?? '—'}
          extra={formatPriceAdd > 0 ? `+${formatPrice(formatPriceAdd)}` : 'Included'}
          done={!!format}
        />

        {/* Scoop count */}
        <SummaryRow
          label="Scoops"
          value={`${scoopCount} scoop${scoopCount > 1 ? 's' : ''}`}
          extra={formatPrice(scoopPrice)}
          done={true}
        />

        {/* Flavors */}
        <div className="space-y-1">
          <div className="flex items-center justify-between">
            <span className="font-nunito font-[700] text-xs text-[#1A1A2E]/50 uppercase tracking-wider">
              Flavors
            </span>
            {filledFlavors.length < scoopCount && (
              <span className="font-nunito font-[700] text-[10px] text-[#FF3EA5]">
                {scoopCount - filledFlavors.length} more needed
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
                    flavor ? 'bg-[#3DFFC0]' : 'bg-[#E0E0E0]'
                  )} />
                  <span className="font-nunito text-sm text-[#1A1A2E]">
                    {flavor?.name ?? (
                      <span className="italic text-[#1A1A2E]/35">Not selected</span>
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
              <span className="font-nunito font-[700] text-xs text-[#1A1A2E]/50 uppercase tracking-wider">
                Toppings
              </span>
              <span className="font-nunito font-[800] text-xs text-[#1A1A2E]/60">
                +{formatPrice(toppingTotal)}
              </span>
            </div>
            <div className="flex flex-wrap gap-1">
              {toppingItems.map((t) => (
                <span
                  key={t.id}
                  className="font-nunito text-xs bg-[#FFF0F8] text-[#FF3EA5] px-2 py-0.5 rounded-[3px]"
                >
                  {t.name}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Price breakdown */}
      <div className="px-5 py-3 border-b border-[#F0F0F0] space-y-1.5">
        <div className="flex justify-between">
          <span className="font-nunito text-xs text-[#1A1A2E]/45">Scoops</span>
          <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">{formatPrice(scoopPrice)}</span>
        </div>
        {formatPriceAdd > 0 && (
          <div className="flex justify-between">
            <span className="font-nunito text-xs text-[#1A1A2E]/45">Format</span>
            <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">+{formatPrice(formatPriceAdd)}</span>
          </div>
        )}
        {toppingTotal > 0 && (
          <div className="flex justify-between">
            <span className="font-nunito text-xs text-[#1A1A2E]/45">Toppings</span>
            <span className="font-nunito font-[700] text-xs text-[#1A1A2E]">+{formatPrice(toppingTotal)}</span>
          </div>
        )}
        <div className="flex justify-between pt-1.5 border-t border-[#F5F5F5]">
          <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">Total</span>
          <span className="font-nunito font-[800] text-sm text-[#FF3EA5]">{formatPrice(price)}</span>
        </div>
      </div>

      {/* CTA */}
      <div className="px-5 py-4 space-y-2">
        {currentStep < 4 ? (
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
              canProceed
                ? 'bg-[#FF3EA5] text-white hover:bg-[#e0348e]'
                : 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
            )}
          >
            Next Step
            <ChevronRight size={15} />
          </button>
        ) : (
          <motion.button
            onClick={handleAddToCart}
            disabled={!isReadyToAdd || added}
            whileTap={isReadyToAdd ? { scale: 0.97 } : {}}
            className={cn(
              'w-full flex items-center justify-center gap-2 py-3 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
              added
                ? 'bg-[#3DFFC0] text-[#1A1A2E]'
                : isReadyToAdd
                ? 'bg-[#FF3EA5] text-white hover:bg-[#e0348e]'
                : 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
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
                    Added! Going to cart…
                  </>
                ) : (
                  <>
                    <ShoppingBag size={15} />
                    Add to Cart
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}

        {!isReadyToAdd && currentStep === 4 && (
          <p className="font-nunito text-[11px] text-[#1A1A2E]/40 text-center">
            Complete all steps to add to cart.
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
          done ? 'bg-[#3DFFC0]' : 'bg-[#E0E0E0]'
        )}>
          {done && <Check size={8} strokeWidth={3} className="text-[#1A1A2E]" />}
        </span>
        <span className="font-nunito font-[700] text-xs text-[#1A1A2E]/50 uppercase tracking-wider">
          {label}
        </span>
      </div>
      <div className="flex items-center gap-1.5 text-right">
        <span className="font-nunito font-[700] text-sm text-[#1A1A2E] truncate max-w-[100px]">
          {value}
        </span>
        {extra && (
          <span className="font-nunito text-xs text-[#1A1A2E]/40 flex-shrink-0">
            {extra}
          </span>
        )}
      </div>
    </div>
  )
}
