'use client'

// ============================================================
// SCOOPZZ! — Custom Order Page
// ============================================================

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import { gsap, useGSAP } from '@/lib/gsap'
import OrderTypeCard   from '@/components/custom/OrderTypeCard'
import CustomOrderForm from '@/components/custom/CustomOrderForm'
import OrderSentModal  from '@/components/custom/OrderSentModal'
import { CUSTOM_ORDER_TYPES } from '@/data/custom-orders'
import { staggerContainer, staggerItem } from '@/lib/utils'
import type { CustomOrderTypeId } from '@/types/product'
import type { CustomOrderFormData } from '@/components/custom/CustomOrderForm'

export default function CustomPage() {
  const [selectedTypeId, setSelectedTypeId] = useState<CustomOrderTypeId | null>(null)
  const [modalOpen, setModalOpen]           = useState(false)
  const [submittedData, setSubmittedData]   = useState<CustomOrderFormData | null>(null)
  const [isLoading, setIsLoading]           = useState(false)
  const root = useRef<HTMLDivElement>(null)

  const selectedType = CUSTOM_ORDER_TYPES.find((t) => t.id === selectedTypeId) ?? null

  // Scroll-away parallax on the yellow header
  useGSAP(
    () => {
      const q = gsap.utils.selector(root)
      gsap.to(q('.custom-header-inner'), {
        y: -50,
        autoAlpha: 0.3,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.custom-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to(q('.custom-header-halftone'), {
        yPercent: 30,
        ease: 'none',
        scrollTrigger: {
          trigger: q('.custom-header'),
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    },
    { scope: root }
  )

  function handleSubmit(data: CustomOrderFormData) {
    setIsLoading(true)
    // Simulate short async delay
    setTimeout(() => {
      setSubmittedData(data)
      setIsLoading(false)
      setModalOpen(true)
    }, 800)
  }

  return (
    <div ref={root} className="min-h-screen bg-[#EDE7DC]">
      {/* Page header */}
      <div className="custom-header bg-[#E7C44D] py-10 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div aria-hidden="true" className="custom-header-halftone halftone absolute inset-0 opacity-20 will-change-transform" />
        <div className="custom-header-inner relative max-w-7xl mx-auto will-change-transform">
          <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
            Momen Spesial
          </p>
          <h1 className="font-display text-[56px] sm:text-[72px] text-[#191512] leading-[0.9]">
            CUSTOM
            <br />
            ORDER
          </h1>
          <p className="font-sans text-[#191512]/60 text-sm mt-3 max-w-md">
            Kue, scoop box, atau booth catering untuk acara kamu.
            Isi formnya — tim kami langsung menghubungi kamu.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* Left: type selector */}
          <div className="space-y-4">
            <div>
              <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-3">
                Step 1 — Pilih Jenis Custom Order
              </p>
              <motion.div
                variants={staggerContainer}
                initial="initial"
                animate="animate"
                className="space-y-3"
              >
                {CUSTOM_ORDER_TYPES.map((type) => (
                  <motion.div key={type.id} variants={staggerItem}>
                    <OrderTypeCard
                      type={type}
                      isSelected={selectedTypeId === type.id}
                      onSelect={() => setSelectedTypeId(type.id as CustomOrderTypeId)}
                    />
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right: form */}
          <div className="lg:sticky lg:top-20">
            <AnimatePresence mode="wait">
              {!selectedType ? (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center gap-4 py-16 bg-white border-2 border-dashed border-[#D4C9B5] rounded-[16px]"
                >
                  <span className="w-16 h-16 rounded-[16px] bg-[#E7C44D] border-2 border-[#191512] shadow-[4px_4px_0_#191512] flex items-center justify-center">
                    <ArrowLeft size={28} className="text-[#191512]" />
                  </span>
                  <div className="space-y-1">
                    <p className="font-sans font-[800] text-base text-[#191512]">
                      Pilih jenis order dulu
                    </p>
                    <p className="font-sans text-sm text-[#191512]/75 max-w-[200px]">
                      Form akan muncul setelah kamu pilih salah satu di kiri.
                    </p>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key={selectedType.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white border border-[#D4C9B5] rounded-[16px] p-6"
                >
                  {/* Form header */}
                  <div className="mb-5 pb-4 border-b border-[#EFE6D4]">
                    <div className="flex items-center gap-2 mb-1">
                      <button
                        onClick={() => setSelectedTypeId(null)}
                        className="lg:hidden text-[#191512]/70 hover:text-[#F2612F] transition-colors"
                        aria-label="Kembali ke pilihan jenis"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/75">
                        Step 2 — Detail Pesanan
                      </p>
                    </div>
                    <h2 className="font-display text-[28px] text-[#191512] leading-none">
                      {selectedType.name.toUpperCase()}
                    </h2>
                  </div>

                  {/* Form */}
                  <CustomOrderForm
                    type={selectedType}
                    onSubmit={handleSubmit}
                    isLoading={isLoading}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Success modal */}
      {submittedData && (
        <OrderSentModal
          isOpen={modalOpen}
          onClose={() => {
            setModalOpen(false)
            setSelectedTypeId(null)
            setSubmittedData(null)
          }}
          customerName={submittedData.customerName}
          customerPhone={submittedData.customerPhone}
          orderType={selectedType?.name ?? 'Custom Order'}
        />
      )}
    </div>
  )
}
