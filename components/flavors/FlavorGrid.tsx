'use client'

// ============================================================
// SCOOPZZ! — Flavor Grid (grouped by category)
// ============================================================

import { motion } from 'framer-motion'
import { AnimatePresence } from 'framer-motion'
import FlavorChip from '@/components/flavors/FlavorChip'
import { FLAVORS, CATEGORY_COLORS, CATEGORY_NAMES } from '@/data/flavors'
import { staggerContainer, staggerItem } from '@/lib/utils'
import type { CategoryId } from '@/types/product'

const DISPLAY_CATEGORIES: CategoryId[] = [
  'classic-hits',
  'fruity-fresh',
  'indulge-mode',
  'weird-wild',
]

interface FlavorGridProps {
  available: string[]
  soldOut: string[]
  seasonal: string[]
}

interface CategorySectionProps {
  category: CategoryId
  available: string[]
  soldOut: string[]
  seasonal: string[]
}

function CategorySection({ category, available, soldOut, seasonal }: CategorySectionProps) {
  const color = CATEGORY_COLORS[category]
  const name = CATEGORY_NAMES[category]
  const isLight = category === 'indulge-mode'

  // Get all flavors in this category that are either available or soldOut
  const categoryFlavors = FLAVORS.filter(
    (f) =>
      f.category === category &&
      !f.isSeasonal &&
      (available.includes(f.id) || soldOut.includes(f.id))
  )

  if (categoryFlavors.length === 0) return null

  const availableInCat = categoryFlavors.filter((f) => available.includes(f.id))
  const soldOutInCat = categoryFlavors.filter((f) => soldOut.includes(f.id))

  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      aria-labelledby={`cat-${category}`}
    >
      {/* Category header */}
      <div className="flex items-center gap-3 mb-4">
        <div
          className="h-8 w-1.5 rounded-full flex-shrink-0"
          style={{ backgroundColor: color }}
        />
        <div>
          <h2
            id={`cat-${category}`}
            className="font-display text-[28px] sm:text-[34px] text-[#1A1A2E] leading-none"
          >
            {name.toUpperCase()}
          </h2>
          <p className="font-nunito text-xs text-[#1A1A2E]/40 mt-0.5">
            {availableInCat.length} available
            {soldOutInCat.length > 0 && ` · ${soldOutInCat.length} sold out`}
          </p>
        </div>

        {/* Category color pill */}
        <span
          className="ml-auto font-nunito font-[800] text-[10px] uppercase tracking-widest px-2.5 py-1 rounded-[3px]"
          style={{
            backgroundColor: `${color}22`,
            color: isLight ? '#1A1A2E' : color,
          }}
        >
          {name}
        </span>
      </div>

      {/* Flavor chips */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
        className="flex flex-wrap gap-2"
      >
        <AnimatePresence mode="popLayout">
          {/* Available first */}
          {availableInCat.map((flavor) => (
            <motion.div key={flavor.id} variants={staggerItem}>
              <FlavorChip
                flavor={flavor}
                isSoldOut={false}
                isSeasonal={seasonal.includes(flavor.id)}
                size="md"
              />
            </motion.div>
          ))}

          {/* Sold out at end */}
          {soldOutInCat.map((flavor) => (
            <motion.div key={`so-${flavor.id}`} variants={staggerItem}>
              <FlavorChip
                flavor={flavor}
                isSoldOut
                size="md"
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </motion.section>
  )
}

export default function FlavorGrid({ available, soldOut, seasonal }: FlavorGridProps) {
  return (
    <div className="space-y-10 sm:space-y-12">
      {DISPLAY_CATEGORIES.map((cat) => (
        <CategorySection
          key={cat}
          category={cat}
          available={available}
          soldOut={soldOut}
          seasonal={seasonal}
        />
      ))}

      {/* Instagram follow footer band */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="bg-[#FF3EA5] rounded-[12px] py-8 px-6 sm:px-10 flex flex-col sm:flex-row items-center justify-between gap-4"
      >
        <div>
          <p className="font-display text-[28px] text-[#FFE135] leading-none">
            STAY IN THE LOOP
          </p>
          <p className="font-nunito text-white/75 text-sm mt-1">
            Flavor board updates daily. Follow us for drops.
          </p>
        </div>
        <a
          href="https://instagram.com/scoopzz"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-shrink-0 font-nunito font-[800] text-sm px-5 py-2.5 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors whitespace-nowrap"
        >
          Follow @scoopzz →
        </a>
      </motion.div>
    </div>
  )
}
