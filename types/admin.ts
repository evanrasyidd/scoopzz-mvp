// ============================================================
// SCOOPZZ! — Admin Types
// ============================================================

import type { OrderStatus } from '@/types/order'

// ------------------------------------------------------------------
// Auth
// ------------------------------------------------------------------

export type AdminRole = 'admin' | 'pos'

export interface AuthState {
  role: AdminRole | null
  isAuthenticated: boolean
}

// ------------------------------------------------------------------
// Flavor Board Management
// ------------------------------------------------------------------

export interface FlavorBoardState {
  available: string[]   // flavor ids currently active
  soldOut: string[]     // flavor ids marked sold out
  seasonal: string[]    // flavor ids in seasonal spotlight
}

// ------------------------------------------------------------------
// Order Queue
// ------------------------------------------------------------------

export interface OrderQueueFilter {
  status: OrderStatus | 'all'
  type: 'online' | 'pos' | 'all'
  dateRange?: {
    from: string // ISO date
    to: string   // ISO date
  }
}

// ------------------------------------------------------------------
// Revenue Dashboard
// ------------------------------------------------------------------

export interface DailyRevenue {
  date: string          // ISO date string (YYYY-MM-DD)
  total: number
  orderCount: number
}

export interface TopFlavor {
  flavorId: string
  flavorName: string
  count: number         // number of times ordered today
}

// ------------------------------------------------------------------
// POS Session
// ------------------------------------------------------------------

export interface POSSession {
  startedAt: string     // ISO 8601
  cashierId?: string
}
