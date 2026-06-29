// ============================================================
// SCOOPZZ! — Order Types
// ============================================================

import type { CartItem } from '@/types/cart'

// ------------------------------------------------------------------
// Order Status
// ------------------------------------------------------------------

export type OrderStatus = 'pending' | 'preparing' | 'ready' | 'done'

export type OrderType = 'online' | 'pos'

export type DeliveryMode = 'pickup' | 'delivery'

export type PaymentMethod = 'qris' | 'transfer' | 'cod'

// ------------------------------------------------------------------
// Order
// ------------------------------------------------------------------

export interface Order {
  id: string                // e.g. "SCZ-A3B7C2"
  items: CartItem[]
  subtotal: number
  total: number             // subtotal (delivery fee added if delivery)
  status: OrderStatus
  type: OrderType
  deliveryMode?: DeliveryMode
  paymentMethod?: PaymentMethod
  customerName?: string
  customerPhone?: string
  deliveryAddress?: string
  notes?: string
  createdAt: string         // ISO 8601
  updatedAt: string         // ISO 8601
}

// ------------------------------------------------------------------
// POS Order (extends online order, no delivery mode)
// ------------------------------------------------------------------

export interface POSOrder extends Omit<Order, 'deliveryMode' | 'paymentMethod'> {
  type: 'pos'
  paymentMethod: 'cash' | 'transfer'
  amountPaid?: number       // cash orders only
  change?: number           // cash orders only
}

// ------------------------------------------------------------------
// Custom Order Request (from /custom page — not tracked in orders store)
// ------------------------------------------------------------------

export interface CustomOrderRequest {
  id: string
  customOrderTypeId: string
  customerName: string
  customerInstagram: string
  customerPhone?: string
  notes: string
  preferredDate?: string
  createdAt: string
}

// ------------------------------------------------------------------
// Revenue Stats (computed, not stored)
// ------------------------------------------------------------------

export interface RevenueStats {
  todayTotal: number
  todayOrderCount: number
  avgOrderValue: number
  topFlavors: Array<{ flavorId: string; flavorName: string; count: number }>
}
