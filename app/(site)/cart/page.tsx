'use client'

// ============================================================
// SCOOPZZ! — Cart Page (multi-step checkout)
// ============================================================

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import CartItemRow        from '@/components/cart/CartItem'
import CartSummary        from '@/components/cart/CartSummary'
import MiniOrderSummary   from '@/components/cart/MiniOrderSummary'
import DeliveryToggle     from '@/components/cart/DeliveryToggle'
import CheckoutForm       from '@/components/cart/CheckoutForm'
import PaymentMethodSelector from '@/components/cart/PaymentMethodSelector'
import PaymentSimulation  from '@/components/cart/PaymentSimulation'
import OrderConfirmation  from '@/components/cart/OrderConfirmation'
import EmptyState         from '@/components/shared/EmptyState'
import { useCartStore }   from '@/stores/cart.store'
import { useOrdersStore } from '@/stores/orders.store'
import { generateOrderCode } from '@/lib/utils'
import type { CartItem } from '@/types/cart'
import type { DeliveryMode, PaymentMethod } from '@/types/order'
import type { CheckoutFormData } from '@/components/cart/CheckoutForm'

type Step = 'review' | 'info' | 'payment-method' | 'processing' | 'done'

const DELIVERY_FEE = 10000 // flat fee, demo purposes

export default function CartPage() {
  const items     = useCartStore((s) => s.items)
  const itemCount = useCartStore((s) => s.itemCount())
  const subtotal  = useCartStore((s) => s.subtotal())
  const clearCart = useCartStore((s) => s.clearCart)
  const addOrder  = useOrdersStore((s) => s.addOrder)

  const [step, setStep]                   = useState<Step>('review')
  const [deliveryMode, setDeliveryMode]    = useState<DeliveryMode>('pickup')
  const [notes, setNotes]                  = useState('')
  const [customerInfo, setCustomerInfo]    = useState<CheckoutFormData | null>(null)
  const [paymentMethod, setPaymentMethod]  = useState<PaymentMethod | null>(null)
  const [orderCode, setOrderCode]          = useState('')

  // Snapshot data for the receipt — captured BEFORE clearCart() runs,
  // since clearing the store would otherwise empty the receipt too.
  const [confirmedItems, setConfirmedItems] = useState<CartItem[]>([])
  const [confirmedTotal, setConfirmedTotal] = useState(0)

  const deliveryFee = deliveryMode === 'delivery' ? DELIVERY_FEE : 0
  const total = subtotal + deliveryFee

  function handleCheckoutStart() {
    if (items.length === 0) return
    setStep('info')
  }

  function handleInfoSubmit(data: CheckoutFormData) {
    setCustomerInfo(data)
    setStep('payment-method')
  }

  function handlePaymentSelect(method: PaymentMethod) {
    setPaymentMethod(method)
    setStep('processing')
  }

  // useCallback so PaymentSimulation's effect (which depends on this
  // reference) doesn't tear down/restart its countdown on unrelated
  // parent re-renders.
  const handlePaymentComplete = useCallback(() => {
    if (!customerInfo || !paymentMethod) return

    const code = generateOrderCode()

    // Snapshot items/total BEFORE clearing the cart so the receipt
    // still has data to display after clearCart() empties the store.
    setConfirmedItems(items)
    setConfirmedTotal(total)
    setOrderCode(code)

    addOrder({
      items,
      subtotal,
      total,
      type: 'online',
      deliveryMode,
      paymentMethod,
      customerName: customerInfo.customerName,
      customerPhone: customerInfo.customerPhone,
      deliveryAddress: customerInfo.deliveryAddress,
      notes: notes.trim() || undefined,
    })

    setStep('done')
    clearCart()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [customerInfo, paymentMethod, items, subtotal, total, deliveryMode, notes, addOrder, clearCart])

  function handleNewOrder() {
    setStep('review')
    setCustomerInfo(null)
    setPaymentMethod(null)
    setNotes('')
    setOrderCode('')
    setConfirmedItems([])
    setConfirmedTotal(0)
  }

  // ── Done state — full receipt page ──────────────────────────────
  if (step === 'done' && customerInfo && paymentMethod) {
    return (
      <div className="min-h-screen bg-[#EDE7DC]">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 py-8">
          <OrderConfirmation
            orderCode={orderCode}
            items={confirmedItems}
            total={confirmedTotal}
            paymentMethod={paymentMethod}
            deliveryMode={deliveryMode}
            customerName={customerInfo.customerName}
            onNewOrder={handleNewOrder}
          />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Page header */}
      <div className="bg-[#191512] py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex items-end justify-between gap-4">
          <div>
            <p className="inline-block bg-[#F2612F] text-[#191512] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
              Review &amp; Bayar
            </p>
            <h1 className="font-display text-[52px] sm:text-[64px] text-[#EDE7DC] leading-none">
              ORDER KAMU
            </h1>
          </div>
          {itemCount > 0 && step === 'review' && (
            <div className="flex items-center gap-2 mb-2">
              <ShoppingBag size={18} className="text-white/40" />
              <span className="font-sans font-[800] text-sm text-white/60">
                {itemCount} item
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-16">
        {items.length === 0 && step === 'review' ? (
          <EmptyState
            title="Keranjang kamu kosong"
            description="Belum ada apa-apa di sini. Yuk racik scoop paling pas buat kamu!"
            action={{ label: 'Racik Es Krim', href: '/builder' }}
          />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8 items-start">
            {/* Left: step content */}
            <div>
              <AnimatePresence mode="wait">
                {step === 'review' && (
                  <motion.div
                    key="review"
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="space-y-3">
                      <AnimatePresence mode="popLayout">
                        {items.map((item) => (
                          <CartItemRow key={item.id} item={item} />
                        ))}
                      </AnimatePresence>
                    </div>

                    <div className="bg-white border border-[#D4C9B5] rounded-[16px] p-4">
                      <DeliveryToggle value={deliveryMode} onChange={setDeliveryMode} />
                    </div>

                    {/* Mobile-only summary (desktop has the sticky sidebar) */}
                    <div className="lg:hidden">
                      <CartSummary
                        subtotal={subtotal}
                        deliveryFee={deliveryFee}
                        itemCount={itemCount}
                        notes={notes}
                        onNotesChange={setNotes}
                        onCheckout={handleCheckoutStart}
                        isCheckoutDisabled={items.length === 0}
                      />
                    </div>
                  </motion.div>
                )}

                {step === 'info' && (
                  <motion.div
                    key="info"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="bg-white border border-[#D4C9B5] rounded-[16px] p-6">
                      <CheckoutForm deliveryMode={deliveryMode} onSubmit={handleInfoSubmit} />
                    </div>
                    {/* Mobile-only mini summary */}
                    <div className="lg:hidden">
                      <MiniOrderSummary items={items} subtotal={subtotal} deliveryFee={deliveryFee} />
                    </div>
                  </motion.div>
                )}

                {step === 'payment-method' && (
                  <motion.div
                    key="payment-method"
                    initial={{ opacity: 0, x: 16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -16 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4"
                  >
                    <div className="bg-white border border-[#D4C9B5] rounded-[16px] p-6">
                      <PaymentMethodSelector
                        total={total}
                        onBack={() => setStep('info')}
                        onConfirm={handlePaymentSelect}
                      />
                    </div>
                    <div className="lg:hidden">
                      <MiniOrderSummary items={items} subtotal={subtotal} deliveryFee={deliveryFee} />
                    </div>
                  </motion.div>
                )}

                {step === 'processing' && paymentMethod && (
                  <motion.div
                    key="processing"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="bg-white border border-[#D4C9B5] rounded-[16px] p-6"
                  >
                    <PaymentSimulation
                      method={paymentMethod}
                      total={total}
                      onComplete={handlePaymentComplete}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right column — desktop only, always shows order context */}
            <div className="hidden lg:block lg:sticky lg:top-20">
              {step === 'review' ? (
                <CartSummary
                  subtotal={subtotal}
                  deliveryFee={deliveryFee}
                  itemCount={itemCount}
                  notes={notes}
                  onNotesChange={setNotes}
                  onCheckout={handleCheckoutStart}
                  isCheckoutDisabled={items.length === 0}
                />
              ) : (
                <MiniOrderSummary items={items} subtotal={subtotal} deliveryFee={deliveryFee} />
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
