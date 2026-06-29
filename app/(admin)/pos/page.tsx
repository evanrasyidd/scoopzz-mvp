'use client'

// ============================================================
// SCOOPZZ! — POS Kasir Page
// ============================================================

import { useState } from 'react'
import POSHeader      from '@/components/pos/POSHeader'
import POSProductGrid from '@/components/pos/POSProductGrid'
import POSCart        from '@/components/pos/POSCart'
import POSCheckout    from '@/components/pos/POSCheckout'
import ReceiptModal   from '@/components/pos/ReceiptModal'
import { useCartStore }   from '@/stores/cart.store'
import { useOrdersStore } from '@/stores/orders.store'
import { generatePOSOrderCode } from '@/lib/pos-utils'
import type { ReceiptData } from '@/lib/pos-utils'
import type { CartItem } from '@/types/cart'

export default function POSPage() {
  const items     = useCartStore((s) => s.items)
  const itemCount = useCartStore((s) => s.itemCount())
  const subtotal  = useCartStore((s) => s.subtotal())
  const addItem   = useCartStore((s) => s.addItem)
  const updateQty = useCartStore((s) => s.updateQty)
  const removeItem = useCartStore((s) => s.removeItem)
  const clearCart = useCartStore((s) => s.clearCart)
  const addOrder  = useOrdersStore((s) => s.addOrder)

  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [receiptOpen, setReceiptOpen]   = useState(false)
  const [receiptData, setReceiptData]   = useState<ReceiptData | null>(null)

  function handleAddItem(item: Omit<CartItem, 'qty'>) {
    addItem({ ...item, qty: 1 })
  }

  function handleCheckoutConfirm(payload: {
    paymentMethod: 'cash' | 'transfer'
    amountPaid?: number
    change?: number
  }) {
    const orderCode = generatePOSOrderCode()
    const now = new Date().toISOString()

    // Save to orders store
    addOrder({
      items,
      subtotal,
      total: subtotal,
      type: 'pos',
    })

    // Build receipt data
    const receipt: ReceiptData = {
      orderCode,
      items: [...items],
      subtotal,
      total: subtotal,
      paymentMethod: payload.paymentMethod,
      amountPaid: payload.amountPaid,
      change: payload.change,
      createdAt: now,
    }

    setReceiptData(receipt)
    setCheckoutOpen(false)
    setReceiptOpen(true)
  }

  function handleNewOrder() {
    clearCart()
    setReceiptData(null)
  }

  return (
    // Override the admin layout's padding — POS is fullscreen
    <div className="h-[calc(100vh-48px)] flex flex-col overflow-hidden bg-[#F5F5F5]">
      {/* POS Header */}
      <POSHeader itemCount={itemCount} subtotal={subtotal} />

      {/* Main split layout */}
      <div className="flex-1 flex overflow-hidden">
        {/* Left 65% — Product Grid */}
        <div className="flex-1 min-w-0 overflow-hidden">
          <POSProductGrid onAddItem={handleAddItem} />
        </div>

        {/* Right 35% — Cart */}
        <div className="w-[300px] xl:w-[340px] flex-shrink-0 overflow-hidden">
          <POSCart
            items={items}
            onUpdateQty={updateQty}
            onRemove={removeItem}
            onClear={clearCart}
            onCheckout={() => setCheckoutOpen(true)}
          />
        </div>
      </div>

      {/* Checkout modal */}
      <POSCheckout
        isOpen={checkoutOpen}
        items={items}
        total={subtotal}
        onClose={() => setCheckoutOpen(false)}
        onConfirm={handleCheckoutConfirm}
      />

      {/* Receipt modal */}
      <ReceiptModal
        isOpen={receiptOpen}
        data={receiptData}
        onClose={() => setReceiptOpen(false)}
        onNewOrder={handleNewOrder}
      />
    </div>
  )
}
