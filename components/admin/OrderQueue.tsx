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
  { id: 'all',       label: 'Semua' },
  { id: 'pending',   label: 'Menunggu',  color: '#C4783C' },
  { id: 'preparing', label: 'Dibuat',    color: '#E7C44D' },
  { id: 'ready',     label: 'Siap',      color: '#B9C849' },
  { id: 'done',      label: 'Selesai',   color: '#A8977E' },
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
                  'flex items-center gap-1.5 font-sans font-[800] text-xs px-3 py-1.5 rounded-[99px] border transition-colors',
                  isActive
                    ? 'border-[#191512] bg-[#191512] text-white'
                    : 'border-[#D4C9B5] bg-white text-[#191512]/55 hover:border-[#191512]'
                )}
              >
                {tab.color && (
                  <span className="w-2 h-2 rounded-full" style={{ backgroundColor: isActive ? 'white' : tab.color }} />
                )}
                {tab.label}
                <span className={cn(
                  'font-sans font-[800] text-[10px] px-1.5 py-0.5 rounded-full',
                  isActive ? 'bg-white/20 text-white' : 'bg-[#EFE6D4] text-[#191512]/70'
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
            className="font-sans font-[700] text-xs px-3 py-1.5 rounded-[10px] border border-[#D4C9B5] bg-white text-[#191512] focus:outline-none focus:border-[#F2612F]"
          >
            <option value="all">Semua Tipe</option>
            <option value="online">Online</option>
            <option value="pos">POS</option>
          </select>

          {orders.length > 0 && (
            <button
              onClick={() => { if (confirm('Hapus semua order?')) clearAll() }}
              className="font-sans font-[700] text-xs px-3 py-1.5 rounded-[10px] border border-[#D4C9B5] bg-white text-[#191512]/75 hover:border-[#F2612F] hover:text-[#F2612F] transition-colors"
            >
              Hapus Semua
            </button>
          )}
        </div>
      </div>

      {/* Orders */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center gap-3 py-16 text-center">
          <RefreshCw size={28} className="text-[#191512]/50" />
          <p className="font-sans font-[700] text-sm text-[#191512]/70">
            {orders.length === 0
              ? 'Belum ada order. Order dari keranjang dan POS akan muncul di sini.'
              : 'Tidak ada order yang cocok dengan filter ini.'}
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
