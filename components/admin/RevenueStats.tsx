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
      label: 'Pendapatan Hari Ini',
      value: formatPriceFull(stats.todayTotal),
      sub: 'Total dari semua order hari ini',
      icon: <TrendingUp size={18} className="text-[#B9C849]" />,
      accent: '#B9C849',
    },
    {
      label: 'Total Order',
      value: String(stats.todayOrderCount),
      sub: `${todayOrders.filter(o => o.type === 'online').length} online · ${todayOrders.filter(o => o.type === 'pos').length} POS`,
      icon: <ShoppingBag size={18} className="text-[#F2612F]" />,
      accent: '#F2612F',
    },
    {
      label: 'Rata-rata Nilai Order',
      value: stats.avgOrderValue > 0 ? formatPrice(stats.avgOrderValue) : '—',
      sub: 'Per order rata-rata',
      icon: <BarChart3 size={18} className="text-[#E7C44D]" />,
      accent: '#E7C44D',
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
            className="bg-white border border-[#D4C9B5] rounded-[16px] p-5 space-y-3"
          >
            <div className="flex items-center justify-between">
              <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/70">
                {card.label}
              </p>
              <div
                className="w-8 h-8 rounded-[12px] flex items-center justify-center"
                style={{ backgroundColor: `${card.accent}18` }}
              >
                {card.icon}
              </div>
            </div>
            <p className="font-display text-[32px] text-[#191512] leading-none">
              {card.value}
            </p>
            <p className="font-sans text-xs text-[#191512]/70">{card.sub}</p>
          </motion.div>
        ))}
      </motion.div>

      {/* Top flavors */}
      <div className="bg-white border border-[#D4C9B5] rounded-[16px] p-5 space-y-4">
        <div className="flex items-center gap-2">
          <Award size={16} className="text-[#E7C44D]" />
          <h3 className="font-sans font-[800] text-sm text-[#191512]">
            Rasa Terlaris Hari Ini
          </h3>
        </div>

        {stats.topFlavors.length === 0 ? (
          <p className="font-sans text-sm text-[#191512]/70 italic py-4 text-center">
            Belum ada data rasa. Order akan muncul di sini.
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
                      <span className="font-sans font-[700] text-sm text-[#191512]">
                        {flavor.flavorName}
                      </span>
                    </div>
                    <span className="font-sans font-[800] text-sm text-[#F2612F]">
                      ×{flavor.count}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 bg-[#EFE6D4] rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.6, delay: i * 0.1, ease: 'easeOut' }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: i === 0 ? '#E7C44D' : i === 1 ? '#F2612F' : '#B9C849',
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
        <div className="bg-white border border-[#D4C9B5] rounded-[16px] p-5 space-y-3">
          <h3 className="font-sans font-[800] text-sm text-[#191512]">
            Rincian Status
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {(['pending', 'preparing', 'ready', 'done'] as const).map((status) => {
              const count = todayOrders.filter((o) => o.status === status).length
              const colors = {
                pending:   '#C4783C',
                preparing: '#E7C44D',
                ready:     '#B9C849',
                done:      '#A8977E',
              }
              const labels = {
                pending:   'Menunggu',
                preparing: 'Dibuat',
                ready:     'Siap',
                done:      'Selesai',
              }
              return (
                <div
                  key={status}
                  className="text-center p-3 rounded-[14px]"
                  style={{ backgroundColor: `${colors[status]}15` }}
                >
                  <p
                    className="font-display text-[28px] leading-none"
                    style={{ color: colors[status] }}
                  >
                    {count}
                  </p>
                  <p className="font-sans font-[800] text-[10px] uppercase tracking-wider text-[#191512]/70 mt-1 capitalize">
                    {labels[status]}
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
