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
  pending:   { label: 'Pending',   color: '#FF8C42', bg: '#FFF3E8', next: 'preparing' },
  preparing: { label: 'Preparing', color: '#FFE135', bg: '#FFFBE0', next: 'ready'     },
  ready:     { label: 'Ready',     color: '#3DFFC0', bg: '#EDFFF9', next: 'done'      },
  done:      { label: 'Done',      color: '#AAAAAA', bg: '#F5F5F5', next: null        },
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
        'bg-white border rounded-[12px] overflow-hidden',
        order.status === 'done' ? 'border-[#EEEEEE] opacity-60' : 'border-[#E0E0E0]'
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-[#F5F5F5]">
        <div className="flex items-center gap-2.5">
          {/* Order type icon */}
          <div className="w-7 h-7 rounded-[6px] bg-[#F0F0F0] flex items-center justify-center">
            {order.type === 'pos'
              ? <ShoppingBag size={13} className="text-[#1A1A2E]/50" />
              : <Bike size={13} className="text-[#FF3EA5]" />
            }
          </div>
          <div>
            <p className="font-nunito font-[800] text-sm text-[#1A1A2E] leading-none">
              {order.id}
            </p>
            <p className="font-nunito text-[10px] text-[#1A1A2E]/40 mt-0.5">
              {formatDate(order.createdAt)} · {formatTime(order.createdAt)}
              {order.type === 'pos' && (
                <span className="ml-1.5 font-[800] text-[#1A1A2E]/30 uppercase tracking-wider">POS</span>
              )}
              {order.deliveryMode && (
                <span className="ml-1.5">
                  {order.deliveryMode === 'pickup' ? '🏪 Pickup' : '🛵 Delivery'}
                </span>
              )}
            </p>
          </div>
        </div>

        {/* Status badge */}
        <span
          className="font-nunito font-[800] text-[11px] uppercase tracking-wider px-2.5 py-1 rounded-[99px]"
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
              <p className="font-nunito font-[700] text-sm text-[#1A1A2E] truncate">
                {item.name}
              </p>
              <p className="font-nunito text-xs text-[#1A1A2E]/40">
                {item.formatName} · {item.scoopCount} scoop{item.scoopCount > 1 ? 's' : ''}
                {item.toppingNames.length > 0 && ` · +${item.toppingNames.join(', ')}`}
              </p>
            </div>
            <div className="text-right flex-shrink-0">
              <span className="font-nunito font-[700] text-sm text-[#1A1A2E]">
                ×{item.qty}
              </span>
              <p className="font-nunito text-xs text-[#1A1A2E]/40">
                {formatPrice(item.price * item.qty)}
              </p>
            </div>
          </div>
        ))}

        {/* Notes */}
        {order.notes && (
          <div className="mt-2 pt-2 border-t border-[#F5F5F5]">
            <p className="font-nunito text-xs text-[#1A1A2E]/50 italic">
              📝 {order.notes}
            </p>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#FAFAFA] border-t border-[#F0F0F0]">
        <span className="font-nunito font-[800] text-sm text-[#1A1A2E]">
          {formatPrice(order.total)}
        </span>

        {nextStatus && (
          <button
            onClick={() => updateStatus(order.id, nextStatus)}
            className="font-nunito font-[800] text-xs px-4 py-1.5 rounded-[5px] bg-[#FF3EA5] text-white hover:bg-[#e0348e] transition-colors"
          >
            Mark as {STATUS_CONFIG[nextStatus].label} →
          </button>
        )}

        {!nextStatus && (
          <span className="font-nunito text-xs text-[#AAAAAA]">Completed</span>
        )}
      </div>
    </motion.div>
  )
}
