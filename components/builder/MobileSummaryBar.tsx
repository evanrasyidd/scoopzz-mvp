'use client'

// ============================================================
// SCOOPZZ! — Mobile Summary Bar (Builder)
// ============================================================
// Always-visible price + progress context on mobile, where the
// full BuilderSummary sidebar is hidden. Prevents the builder flow
// from feeling "empty" when scrolled past the step content.

import { motion, AnimatePresence } from 'framer-motion'
import { ChevronRight, ShoppingBag, Check } from 'lucide-react'
import { cn, formatPrice } from '@/lib/utils'
import { getFlavorById } from '@/data/flavors'
import type { BuilderStep } from '@/stores/builder.store'

interface MobileSummaryBarProps {
  currentStep: BuilderStep
  price: number
  flavors: string[]
  scoopCount: number
  canProceed: boolean
  isReadyToAdd: boolean
  added: boolean
  onNext: () => void
  onAddToCart: () => void
}

export default function MobileSummaryBar({
  currentStep,
  price,
  flavors,
  scoopCount,
  canProceed,
  isReadyToAdd,
  added,
  onNext,
  onAddToCart,
}: MobileSummaryBarProps) {
  const filledCount = flavors.filter(Boolean).length
  const flavorPreview = flavors
    .map((id) => (id ? getFlavorById(id)?.name : null))
    .filter(Boolean)
    .join(' + ')

  return (
    <div className="lg:hidden sticky bottom-0 left-0 right-0 -mx-4 sm:-mx-6 mt-8 bg-white border-t border-[#E0E0E0] px-4 py-3 shadow-[0_-4px_16px_rgba(0,0,0,0.06)] z-30">
      <div className="flex items-center justify-between gap-3">
        {/* Live price + context */}
        <div className="min-w-0 flex-1">
          <p className="font-display text-[24px] text-[#FF3EA5] leading-none">
            {formatPrice(price)}
          </p>
          <p className="font-nunito text-[11px] text-[#1A1A2E]/45 truncate">
            {flavorPreview || `${scoopCount} scoop${scoopCount > 1 ? 's' : ''} · ${filledCount}/${flavors.length} flavor dipilih`}
          </p>
        </div>

        {/* CTA */}
        {currentStep < 4 ? (
          <button
            onClick={onNext}
            disabled={!canProceed}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-5 py-3 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
              canProceed
                ? 'bg-[#FF3EA5] text-white'
                : 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
            )}
          >
            Lanjut
            <ChevronRight size={15} />
          </button>
        ) : (
          <motion.button
            onClick={onAddToCart}
            disabled={!isReadyToAdd || added}
            whileTap={isReadyToAdd ? { scale: 0.97 } : {}}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5 px-5 py-3 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
              added
                ? 'bg-[#3DFFC0] text-[#1A1A2E]'
                : isReadyToAdd
                ? 'bg-[#FF3EA5] text-white'
                : 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
            )}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={added ? 'added' : 'add'}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex items-center gap-1.5"
              >
                {added ? (
                  <>
                    <Check size={14} strokeWidth={3} />
                    Added!
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} />
                    Add to Cart
                  </>
                )}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        )}
      </div>
    </div>
  )
}
