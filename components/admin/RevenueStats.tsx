'use client'

// ============================================================
// SCOOPZZ! — Revenue Stats
// ============================================================

import { useMemo } from 'react'
import { motion } from 'framer-motion'
import { TrendingUp, ShoppingBag, BarChart3, Award } from 'lucide-react'
import { useOrdersStore, computeRevenue, filterTodayOrders } from '@/stores/orders.store'
import { formatPrice, formatPriceFull } from '@/lib/utils'
import { staggerContainer, staggerItem } from '@/lib/utils'

export default function RevenueStats() {
  // Select the raw `orders` array (stable reference) — NOT a method
  // that returns a freshly computed object/array, which would break
  // React's useSyncExternalStore snapshot-equality check and trigger
  // "The result of getSnapshot should be cached to avoid an infinite
  // loop". Derive the computed values locally via useMemo instead.
  const orders = useOrdersStore((s) => s.orders)

  const stats = useMemo(() => computeRevenue(orders), [orders])
  const todayOrders = useMemo(() => filterTodayOrders(orders), [orders])

  const statCards = [
    {
      label: "Today's Revenue",
      value: formatPriceFull(stats.todayTotal),
      sub: 'Total dari semua order hari ini',
      icon: <TrendingUp size={18} className="text-[#3DFFC0]" />,
      accent: '#3DFFC0',
    },
    {
      label: 'Total Orders',
      value: String(stats.todayOrderCount),
      sub: `${todayOrders.filter(o => o.type === 'online').length} online · ${todayOrders.filter(o => o.type === 'pos').length} POS`,
      icon: <ShoppingBag size={18} className="text-[#FF3EA5]" />,
      accent: '#FF3EA5',
    },
    {
      label: 'Avg Order Value',
      value: stats.avgOrderValue > 0 ? formatPrice(stats.avgOrderValue) : '—',
      sub: 'Per order rata-rata',
      icon: <BarChart3 size={18} className="text-[#FFE135]" />,
      accent: '#FFE135',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Stat cards */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="grid grid-cols-1 sm:grid-cols-3 gap-4"
      >
        {statCards.map((card) => (
          <motion.div
            key={card.label}
            variants={staggerItem}
            className="bg-white border border-[#E0E0E0] rounded-[12px] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40">
                {card.label}
              </p>
              <div
                className="w-8 h-8 rounded-[8px] flex items-center justify-center"
                style={{ backgroundColor: `${card.accent}18` }}
              >
                {card.icon}
              </div>
            </div>
            <p className="font-display text-[32px] text-[#1A1A2E] leading-none">
              {card.value}
            </p>
            <p className="font-nunito text-xs text-[#1A1A2E]/40">{card.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Top flavors */}
      <div className="bg-white border border-[#E0E0E0] rounded-[12px] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Award size={16} className="text-[#FFE135]" />
          <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            Top Flavors Today
          </h3>
        </div>

        {stats.topFlavors.length === 0 ? (
          <p className="font-nunito text-sm text-[#1A1A2E]/40 italic py-4 text-center">
            No flavor data yet. Orders will appear here.
          </p>
        ) : (
          <div className="space-y-3">
            {stats.topFlavors.map((flavor, i) => {
              const maxCount = stats.topFlavors[0]?.count ?? 1
              const pct = Math.round((flavor.count / maxCount) * 100)
              const medals = ['🥇', '🥈', '🥉']

              return (
                <div key={flavor.flavorId} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-base">{medals[i] ?? '🍦'}</span>
                      <span className="font-nunito font-[700] text-sm text-[#1A1A2E]">
                        {flavor.flavorName}
                      </span>
                    </div>
                    <span className="font-nunito font-[800] text-sm text-[#FF3EA5]">
                      ×{flavor.count}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 bg-[#F0F0F0] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: i === 0 ? '#FFE135' : i === 1 ? '#FF3EA5' : '#3DFFC0',
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Today's order breakdown */}
      {todayOrders.length > 0 && (
        <div className="bg-white border border-[#E0E0E0] rounded-[12px] p-5 space-y-3">
          <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            Status Breakdown
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(['pending', 'preparing', 'ready', 'done'] as const).map((status) => {
              const count = todayOrders.filter((o) => o.status === status).length
              const colors = {
                pending:   '#FF8C42',
                preparing: '#FFE135',
                ready:     '#3DFFC0',
                done:      '#AAAAAA',
              }
              return (
                <div
                  key={status}
                  className="text-center p-3 rounded-[10px]"
                  style={{ backgroundColor: `${colors[status]}15` }}
                >
                  <p
                    className="font-display text-[28px] leading-none"
                    style={{ color: colors[status] }}
                  >
                    {count}
                  </p>
                  <p className="font-nunito font-[800] text-[10px] uppercase tracking-wider text-[#1A1A2E]/50 mt-1 capitalize">
                    {status}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
