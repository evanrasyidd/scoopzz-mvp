// ============================================================
// SCOOPZZ! — Orders Store
// Persists to localStorage: 'scoopzz_orders_v1'
// ============================================================

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Order, OrderStatus, OrderType, DeliveryMode, RevenueStats } from '@/types/order'
import type { CartItem } from '@/types/cart'
import { generateOrderCode, isToday } from '@/lib/utils'
import { getFlavorById } from '@/data/flavors'

// ------------------------------------------------------------------
// Store interface
// ------------------------------------------------------------------

interface OrdersState {
  orders: Order[]

  // Actions
  addOrder: (payload: {
    items: CartItem[]
    subtotal: number
    total: number
    type: OrderType
    deliveryMode?: DeliveryMode
    paymentMethod?: import('@/types/order').PaymentMethod
    customerName?: string
    customerPhone?: string
    deliveryAddress?: string
    notes?: string
  }) => Order

  updateStatus: (id: string, status: OrderStatus) => void
  deleteOrder: (id: string) => void
  clearAllOrders: () => void

  // Computed
  getTodayOrders: () => Order[]
  getOrdersByStatus: (status: OrderStatus) => Order[]
  getOrdersByType: (type: OrderType) => Order[]
  getOrderById: (id: string) => Order | undefined
  getTodayRevenue: () => RevenueStats
}

// ------------------------------------------------------------------
// Revenue computation helper
// ------------------------------------------------------------------

export function computeRevenue(orders: Order[]): RevenueStats {
  const todayOrders = orders.filter(
    (o) => isToday(o.createdAt) && o.status !== 'pending'
  )

  const todayTotal = todayOrders.reduce((sum, o) => sum + o.total, 0)
  const todayOrderCount = todayOrders.length
  const avgOrderValue = todayOrderCount > 0 ? Math.round(todayTotal / todayOrderCount) : 0

  // Count flavor occurrences across today's orders
  const flavorCount: Record<string, number> = {}
  todayOrders.forEach((order) => {
    order.items.forEach((item) => {
      item.flavors.forEach((flavorId) => {
        flavorCount[flavorId] = (flavorCount[flavorId] ?? 0) + item.qty
      })
    })
  })

  const topFlavors = Object.entries(flavorCount)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 3)
    .map(([flavorId, count]) => ({
      flavorId,
      flavorName: getFlavorById(flavorId)?.name ?? flavorId,
      count,
    }))

  return { todayTotal, todayOrderCount, avgOrderValue, topFlavors }
}

/**
 * Pure helper — filters orders created today.
 * Exported so components can derive this via useMemo from the raw
 * `orders` array instead of calling a store method inside a Zustand
 * selector (which would return a new array reference every render
 * and trigger React's "getSnapshot should be cached" infinite-loop
 * guard).
 */
export function filterTodayOrders(orders: Order[]): Order[] {
  return orders.filter((o) => isToday(o.createdAt))
}

// ------------------------------------------------------------------
// Store
// ------------------------------------------------------------------

export const useOrdersStore = create<OrdersState>()(
  persist(
    (set, get) => ({
      orders: [],

      // ── Add new order ───────────────────────────────────────────
      addOrder: (payload) => {
        const now = new Date().toISOString()
        const newOrder: Order = {
          id: generateOrderCode(),
          items: payload.items,
          subtotal: payload.subtotal,
          total: payload.total,
          status: 'pending',
          type: payload.type,
          deliveryMode: payload.deliveryMode,
          paymentMethod: payload.paymentMethod,
          customerName: payload.customerName,
          customerPhone: payload.customerPhone,
          deliveryAddress: payload.deliveryAddress,
          notes: payload.notes,
          createdAt: now,
          updatedAt: now,
        }

        set((state) => ({
          orders: [newOrder, ...state.orders],
        }))

        return newOrder
      },

      // ── Update order status ─────────────────────────────────────
      updateStatus: (id, status) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === id
              ? { ...o, status, updatedAt: new Date().toISOString() }
              : o
          ),
        })),

      // ── Delete order ────────────────────────────────────────────
      deleteOrder: (id) =>
        set((state) => ({
          orders: state.orders.filter((o) => o.id !== id),
        })),

      // ── Clear all ───────────────────────────────────────────────
      clearAllOrders: () => set({ orders: [] }),

      // ── Computed ─────────────────────────────────────────────────
      getTodayOrders: () =>
        filterTodayOrders(get().orders),

      getOrdersByStatus: (status) =>
        get().orders.filter((o) => o.status === status),

      getOrdersByType: (type) =>
        get().orders.filter((o) => o.type === type),

      getOrderById: (id) =>
        get().orders.find((o) => o.id === id),

      getTodayRevenue: () =>
        computeRevenue(get().orders),
    }),
    {
      name: 'scoopzz_orders_v1',
    }
  )
)
