'use client'

// ============================================================
// SCOOPZZ! — Product Grid
// ============================================================

import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutGrid, List } from 'lucide-react'
import ProductCard from '@/components/menu/ProductCard'
import CategoryFilter from '@/components/menu/CategoryFilter'
import FormatTabs from '@/components/menu/FormatTabs'
import SearchBar from '@/components/menu/SearchBar'
import EmptyState from '@/components/shared/EmptyState'
import { PRODUCTS } from '@/data/products'
import { CATEGORIES, CATEGORY_NAMES } from '@/data/flavors'
import { cn } from '@/lib/utils'
import type { CategoryId, FormatId } from '@/types/product'

export default function ProductGrid() {
  const [category, setCategory] = useState<CategoryId | 'all'>('all')
  const [format, setFormat] = useState<FormatId | 'all'>('all')
  const [search, setSearch] = useState('')

  // AND-logic filtering
  const filtered = useMemo(() => {
    const q = search.toLowerCase().trim()

    return PRODUCTS.filter((p) => {
      const matchCat = category === 'all' || p.categoryId === category
      const matchFmt = format === 'all' || p.formatIds.includes(format)
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        CATEGORY_NAMES[p.categoryId].toLowerCase().includes(q)
      return matchCat && matchFmt && matchSearch
    })
  }, [category, format, search])

  // Counts per category for filter badges
  const counts = useMemo<Partial<Record<CategoryId | 'all', number>>>(() => {
    const base = PRODUCTS.filter((p) => {
      const matchFmt = format === 'all' || p.formatIds.includes(format)
      const q = search.toLowerCase().trim()
      const matchSearch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q)
      return matchFmt && matchSearch
    })

    const result: Partial<Record<CategoryId | 'all', number>> = {
      all: base.length,
    }
    CATEGORIES.forEach((cat) => {
      result[cat] = base.filter((p) => p.categoryId === cat).length
    })
    return result
  }, [format, search])

  return (
    <div className="space-y-6">
      {/* Sticky filter bar */}
      <div className="sticky top-16 z-30 bg-[#EDE7DC]/95 backdrop-blur-sm py-3 border-b border-[#D4C9B5] -mx-4 px-4 sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="space-y-2.5">
          {/* Row 1: Category + Search */}
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <CategoryFilter
                selected={category}
                onChange={setCategory}
                counts={counts}
              />
            </div>
            <div className="flex-shrink-0 hidden sm:block">
              <SearchBar value={search} onChange={setSearch} />
            </div>
          </div>

          {/* Row 2: Format tabs + mobile search */}
          <div className="flex items-center gap-3">
            <div className="flex-1 min-w-0">
              <FormatTabs selected={format} onChange={setFormat} />
            </div>
            <div className="flex-shrink-0 sm:hidden">
              <SearchBar value={search} onChange={setSearch} className="w-32" />
            </div>
          </div>
        </div>

        {/* Active filters summary */}
        {(category !== 'all' || format !== 'all' || search) && (
          <div className="flex items-center gap-2 mt-2">
            <span className="font-sans text-xs text-[#191512]/70">
              {filtered.length} hasil
            </span>
            <button
              onClick={() => { setCategory('all'); setFormat('all'); setSearch('') }}
              className="font-sans font-[700] text-xs text-[#F2612F] hover:underline"
            >
              Hapus filter
            </button>
          </div>
        )}
      </div>

      {/* Grid */}
      <AnimatePresence mode="popLayout">
        {filtered.length === 0 ? (
          <motion.div
            key="empty"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <EmptyState
              title="Tidak ada hasil"
              description={`Belum ada es krim yang cocok dengan "${search || 'filter kamu'}". Coba ganti rasa atau kategorinya.`}
              action={{
                label: 'Reset Filter',
                onClick: () => { setCategory('all'); setFormat('all'); setSearch('') },
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="grid"
            layout
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
