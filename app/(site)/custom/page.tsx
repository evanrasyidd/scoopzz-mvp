'use client'

// ============================================================
// SCOOPZZ! — Custom Order Page
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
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

  const selectedType = CUSTOM_ORDER_TYPES.find((t) => t.id === selectedTypeId) ?? null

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
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Page header */}
      <div className="bg-[#FFE135] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50 mb-2">
            Special Occasions
          </p>
          <h1 className="font-display text-[56px] sm:text-[72px] text-[#1A1A2E] leading-none">
            CUSTOM
            <br />
            ORDERS
          </h1>
          <p className="font-nunito text-[#1A1A2E]/60 text-sm mt-3 max-w-md">
            Cakes, scoop boxes, atau catering booth untuk event lo.
            Fill the form — tim kita akan menghubungi kamu langsung.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">

          {/* Left: type selector */}
          <div className="space-y-4">
            <div>
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50 mb-3">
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
                  className="flex flex-col items-center justify-center text-center gap-4 py-16 bg-white border-2 border-dashed border-[#E0E0E0] rounded-[16px]"
                >
                  <span className="text-5xl">👈</span>
                  <div className="space-y-1">
                    <p className="font-nunito font-[800] text-base text-[#1A1A2E]">
                      Pilih jenis order dulu
                    </p>
                    <p className="font-nunito text-sm text-[#1A1A2E]/45 max-w-[200px]">
                      Form akan muncul setelah lo pilih salah satu di kiri.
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
                  className="bg-white border border-[#E0E0E0] rounded-[16px] p-6"
                >
                  {/* Form header */}
                  <div className="mb-5 pb-4 border-b border-[#F0F0F0]">
                    <div className="flex items-center gap-2 mb-1">
                      <button
                        onClick={() => setSelectedTypeId(null)}
                        className="lg:hidden text-[#1A1A2E]/40 hover:text-[#FF3EA5] transition-colors"
                        aria-label="Back to type selection"
                      >
                        <ArrowLeft size={16} />
                      </button>
                      <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40">
                        Step 2 — Detail Pesanan
                      </p>
                    </div>
                    <h2 className="font-display text-[28px] text-[#1A1A2E] leading-none">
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
