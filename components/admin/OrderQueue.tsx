'use client'

// ============================================================
// SCOOPZZ! — Order Queue
// ============================================================

import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RefreshCw } from 'lucide-react'
import OrderCard from '@/components/admin/OrderCard'
import { useOrdersStore } from '@/stores/orders.store'
import { cn } from '@/lib/utils'
import type { OrderStatus } from '@/types/order'

const STATUS_TABS: { id: OrderStatus | 'all'; label: string; color?: string }[] = [
  { id: 'all',       label: 'All' },
  { id: 'pending',   label: 'Pending',   color: '#FF8C42' },
  { id: 'preparing', label: 'Preparing', color: '#FFE135' },
  { id: 'ready',     label: 'Ready',     color: '#3DFFC0' },
  { id: 'done',      label: 'Done',      color: '#AAAAAA' },
]

export default function OrderQueue() {
  const orders      = useOrdersStore((s) => s.orders)
  const clearAll    = useOrdersStore((s) => s.clearAllOrders)
  const [filter, setFilter] = useState<OrderStatus | 'all'>('all')
  const [typeFilter, setTypeFilter] = useState<'all' | 'online' | 'pos'>('all')

  const filtered = orders.filter((o) => {
    const matchStatus = filter === 'all' || o.status === filter
    const matchType   = typeFilter === 'all' || o.type === typeFilter
    return matchStatus && matchType
  })

  const countByStatus = (status: OrderStatus | 'all') =>
    status === 'all'
      ? orders.length
      : orders.filter((o) => o.status === status).length

  return (
    <div className="space-y-4">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        {/* Status filter */}
        <div className="flex items-center gap-1 flex-wrap">
          {STATUS_TABS.map((tab) => {
            const count = countByStatus(tab.id)
            const isActive = filter === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={cn(
                  'flex items-center gap-1.5 font-nunito font-[800] text-xs px-3 py-1.5 rounded-[99px] border transition-colors',
                  isActive
                    ? 'border-[#1A1A2E] bg-[#1A1A2E] text-white'
                    : 'border-[#E0E0E0] bg-white text-[#1A1A2E]/55 hover:border-[#1A1A2E]'
                )}
              >
                {tab.color && (
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isActive ? 'white' : tab.color }} />
                )}
                {tab.label}
                <span className={cn(
                  'font-nunito font-[800] text-[10px] px-1.5 py-0.5 rounded-full',
                  isActive ? 'bg-white/20 text-white' : 'bg-[#F0F0F0] text-[#1A1A2E]/50'
                )}>
                  {count}
                </span>
              </button>
            )
          })}
        </div>

        {/* Type filter + clear */}
        <div className="flex items-center gap-2">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value as typeof typeFilter)}
            className="font-nunito font-[700] text-xs px-3 py-1.5 rounded-[5px] border border-[#E0E0E0] bg-white text-[#1A1A2E] focus:outline-none focus:border-[#FF3EA5]"
          >
            <option value="all">All Types</option>
            <option value="online">Online</option>
            <option value="pos">POS</option>
          </select>

          {orders.length > 0 && (
            <button
              onClick={() => { if (confirm('Clear all orders?')) clearAll() }}
              className="font-nunito font-[700] text-xs px-3 py-1.5 rounded-[5px] border border-[#E0E0E0] bg-white text-[#1A1A2E]/50 hover:border-[#FF3EA5] hover:text-[#FF3EA5] transition-colors"
            >
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <RefreshCw size={28} className="text-[#1A1A2E]/20" />
          <p className="font-nunito font-[700] text-sm text-[#1A1A2E]/40">
            {orders.length === 0
              ? 'No orders yet. Orders from the cart and POS will appear here.'
              : 'No orders match this filter.'}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  )
}
