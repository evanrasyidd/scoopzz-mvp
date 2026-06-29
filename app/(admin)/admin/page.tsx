'use client'

// ============================================================
// SCOOPZZ! — Admin Panel Page
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Leaf, ShoppingBag, BarChart3 } from 'lucide-react'
import FlavorToggle    from '@/components/admin/FlavorToggle'
import SeasonalManager from '@/components/admin/SeasonalManager'
import OrderQueue      from '@/components/admin/OrderQueue'
import RevenueStats    from '@/components/admin/RevenueStats'
import { useFlavorsStore } from '@/stores/flavors.store'
import { FLAVORS, CATEGORIES, CATEGORY_NAMES } from '@/data/flavors'
import { cn } from '@/lib/utils'
import type { CategoryId } from '@/types/product'

type TabId = 'flavor-board' | 'order-queue' | 'revenue'

const TABS: { id: TabId; label: string; icon: React.ReactNode }[] = [
  { id: 'flavor-board', label: 'Flavor Board', icon: <Leaf size={14} /> },
  { id: 'order-queue',  label: 'Order Queue',  icon: <ShoppingBag size={14} /> },
  { id: 'revenue',      label: 'Revenue',      icon: <BarChart3 size={14} /> },
]

// ── Flavor Board Tab ──────────────────────────────────────────────

function FlavorBoardTab() {
  const available       = useFlavorsStore((s) => s.available)
  const soldOut         = useFlavorsStore((s) => s.soldOut)
  const seasonal        = useFlavorsStore((s) => s.seasonal)
  const toggleAvailable = useFlavorsStore((s) => s.toggleAvailable)
  const toggleSoldOut   = useFlavorsStore((s) => s.toggleSoldOut)
  const addSeasonal     = useFlavorsStore((s) => s.addSeasonal)
  const removeSeasonal  = useFlavorsStore((s) => s.removeSeasonal)
  const resetToDefaults = useFlavorsStore((s) => s.resetToDefaults)

  const [activeCategory, setActiveCategory] = useState<CategoryId | 'all'>('all')

  const displayCats: (CategoryId | 'all')[] = ['all', ...CATEGORIES.filter(c => c !== 'seasonal')]

  const visibleFlavors = FLAVORS.filter(
    (f) => !f.isSeasonal && (activeCategory === 'all' || f.category === activeCategory)
  )

  return (
    <div className="space-y-6">
      {/* Seasonal manager */}
      <div className="bg-white border border-[#E0E0E0] rounded-[12px] p-5">
        <SeasonalManager
          seasonal={seasonal}
          available={available}
          onAdd={addSeasonal}
          onRemove={removeSeasonal}
        />
      </div>

      {/* Flavor toggles */}
      <div className="bg-white border border-[#E0E0E0] rounded-[12px] p-5 space-y-4">
        <div className="flex items-center justify-between gap-3 flex-wrap">
          <h3 className="font-nunito font-[800] text-sm text-[#1A1A2E]">
            Flavor Board
            <span className="ml-2 font-nunito font-[400] text-xs text-[#1A1A2E]/40">
              {available.length} active · {soldOut.length} sold out
            </span>
          </h3>
          <button
            onClick={() => { if (confirm('Reset to defaults?')) resetToDefaults() }}
            className="font-nunito font-[700] text-xs text-[#1A1A2E]/40 hover:text-[#FF3EA5] transition-colors underline underline-offset-2"
          >
            Reset to defaults
          </button>
        </div>

        {/* Category filter */}
        <div className="flex gap-1.5 flex-wrap">
          {displayCats.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                'font-nunito font-[800] text-[10px] uppercase tracking-wider px-2.5 py-1.5 rounded-[5px] border transition-colors',
                activeCategory === cat
                  ? 'bg-[#1A1A2E] border-[#1A1A2E] text-white'
                  : 'bg-white border-[#E0E0E0] text-[#1A1A2E]/50 hover:border-[#1A1A2E]'
              )}
            >
              {cat === 'all' ? 'All' : CATEGORY_NAMES[cat]}
            </button>
          ))}
        </div>

        {/* Flavor list */}
        <div className="space-y-2">
          {visibleFlavors.map((flavor) => (
            <FlavorToggle
              key={flavor.id}
              flavor={flavor}
              isAvailable={available.includes(flavor.id)}
              isSoldOut={soldOut.includes(flavor.id)}
              isSeasonal={seasonal.includes(flavor.id)}
              onToggleAvailable={() => toggleAvailable(flavor.id)}
              onToggleSoldOut={() => toggleSoldOut(flavor.id)}
            />
          ))}
        </div>
      </div>
    </div>
  )
}

// ── Main Page ─────────────────────────────────────────────────────

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<TabId>('flavor-board')

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-16">
      {/* Page header */}
      <div className="mb-6">
        <h1 className="font-display text-[40px] text-[#1A1A2E] leading-none">
          ADMIN PANEL
        </h1>
        <p className="font-nunito text-sm text-[#1A1A2E]/45 mt-1">
          Manage flavors, track orders, and monitor revenue.
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-6 bg-white border border-[#E0E0E0] rounded-[10px] p-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'relative flex-1 flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-[7px] font-nunito font-[800] text-xs transition-colors',
              activeTab === tab.id
                ? 'bg-[#1A1A2E] text-white'
                : 'text-[#1A1A2E]/50 hover:text-[#1A1A2E]'
            )}
          >
            {tab.icon}
            <span className="hidden sm:inline">{tab.label}</span>
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
        >
          {activeTab === 'flavor-board' && <FlavorBoardTab />}
          {activeTab === 'order-queue'  && <OrderQueue />}
          {activeTab === 'revenue'      && <RevenueStats />}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
