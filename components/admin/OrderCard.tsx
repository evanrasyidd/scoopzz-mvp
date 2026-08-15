'use client'

// ============================================================
// SCOOPZZ! — Order Card
// ============================================================

import { motion } from 'framer-motion'
import { Clock, ShoppingBag, Bike, Store } from 'lucide-react'
import { cn, formatPrice, formatTime, formatDate } from '@/lib/utils'
import { useOrdersStore } from '@/stores/orders.store'
import type { Order, OrderStatus } from '@/types/order'

const STATUS_CONFIG: Record<OrderStatus, { label: string; color: string; bg: string; next: OrderStatus | null }> = {
  pending:   { label: 'Menunggu',  color: '#C4783C', bg: '#F4ECDE', next: 'preparing' },
  preparing: { label: 'Dibuat',    color: '#E7C44D', bg: '#F7EFD8', next: 'ready'     },
  ready:     { label: 'Siap',      color: '#B9C849', bg: '#E8EDD9', next: 'done'      },
  done:      { label: 'Selesai',   color: '#A8977E', bg: '#EDE7DC', next: null        },
}

interface OrderCardProps {
  order: Order
}

export default function OrderCard({ order }: OrderCardProps) {
  const updateStatus = useOrdersStore((s) => s.updateStatus)
  const cfg = STATUS_CONFIG[order.status]
  const nextStatus = cfg.next

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.2 }}
      className={cn(
        'bg-white border rounded-[16px] overflow-hidden',
        order.status === 'done' ? 'border-[#EDE4D2] opacity-60' : 'border-[#D4C9B5]'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#EDE7DC]">
        <div className="flex items-center gap-2.5">
          {/* Order type icon */}
          <div className="w-7 h-7 rounded-[12px] bg-[#EFE6D4] flex items-center justify-center">
            {order.type === 'pos'
              ? <ShoppingBag size={13} className="text-[#191512]/75" />
              : <Bike size={13} className="text-[#F2612F]" />
            }
          </div>
          <div>
            <p className="font-sans font-[800] text-sm text-[#191512] leading-none">
              {order.id}
            </p>
            <p className="font-sans text-[10px] text-[#191512]/70 mt-0.5">
              {formatDate(order.createdAt)} · {formatTime(order.createdAt)}
              {order.type === 'pos' && (
                <span className="ml-1.5 font-[800] text-[#191512]/60 uppercase tracking-wider">POS</span>
              )}
              {order.deliveryMode && (
                <span className="ml-1.5">
                  {order.deliveryMode === 'pickup' ? '🏪 Ambil Sendiri' : '🛵 Diantar'}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Status badge */}
        <span
          className="font-sans font-[800] text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-[99px]"
          style={{ backgroundColor: cfg.bg, color: cfg.color }}
        >
          {cfg.label}
        </span>
      </div>

      {/* Items */}
      <div className="px-4 py-3 space-y-1.5">
        {order.items.map((item) => (
          <div key={item.id} className="flex justify-between items-start gap-3">
            <div className="min-w-0">
              <p className="font-sans font-[700] text-sm text-[#191512] truncate">
                {item.name}
              </p>
              <p className="font-sans text-xs text-[#191512]/70">
                {item.formatName} · {item.scoopCount} scoop{item.scoopCount > 1 ? 's' : ''}
                {item.toppingNames.length > 0 && ` · +${item.toppingNames.join(', ')}`}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="font-sans font-[700] text-sm text-[#191512]">
                ×{item.qty}
              </span>
              <p className="font-sans text-xs text-[#191512]/70">
                {formatPrice(item.price * item.qty)}
              </p>
            </div>
          </div>
        ))}

        {/* Notes */}
        {order.notes && (
          <div className="mt-2 pt-2 border-t border-[#EDE7DC]">
            <p className="font-sans text-xs text-[#191512]/75 italic">
              {order.notes}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#EDE7DC] border-t border-[#EFE6D4]">
        <span className="font-sans font-[800] text-sm text-[#191512]">
          {formatPrice(order.total)}
        </span>

        {nextStatus && (
          <button
            onClick={() => updateStatus(order.id, nextStatus)}
            className="font-sans font-[800] text-xs px-4 py-1.5 rounded-[10px] bg-[#F2612F] text-white hover:bg-[#D1541D] transition-colors"
          >
            Tandai {STATUS_CONFIG[nextStatus].label} →
          </button>
        )}

        {!nextStatus && (
          <span className="font-sans text-xs text-[#A8977E]">Selesai</span>
        )}
      </div>
    </motion.div>
  )
}
