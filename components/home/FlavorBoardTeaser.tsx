'use client'

// ============================================================
// SCOOPZZ! — Flavor Board Teaser Section
// ============================================================

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { useFlavorsStore } from '@/stores/flavors.store'
import { FLAVORS, CATEGORY_COLORS } from '@/data/flavors'
import { staggerContainer, staggerItem } from '@/lib/utils'
import type { CategoryId } from '@/types/product'

function FlavorChipPreview({
  name,
  category,
}: {
  name: string
  category: CategoryId
}) {
  const color = CATEGORY_COLORS[category]
  const isLight = category === 'indulge-mode'

  return (
    <motion.span
      variants={staggerItem}
      className="inline-flex items-center gap-1.5 font-nunito font-[700] text-sm px-4 py-2 rounded-[99px] border-2 border-white/30 bg-white/15 text-white backdrop-blur-sm whitespace-nowrap"
    >
      <span
        className="w-2 h-2 rounded-full flex-shrink-0"
        style={{ backgroundColor: color }}
      />
      {name}
    </motion.span>
  )
}

export default function FlavorBoardTeaser() {
  const available = useFlavorsStore((s) => s.available)

  // Pick 8 available flavors to preview
  const preview = FLAVORS
    .filter((f) => available.includes(f.id) && !f.isSeasonal)
    .slice(0, 8)

  const total = available.length

  return (
    <section className="section-pink py-16 sm:py-20 overflow-hidden" aria-labelledby="board-teaser-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="space-y-5"
          >
            <span className="inline-flex font-nunito font-[800] text-[11px] uppercase tracking-widest bg-white/20 text-white px-3 py-1.5 rounded-[3px]">
              Updated Daily
            </span>

            <h2
              id="board-teaser-heading"
              className="font-display text-[52px] sm:text-[64px] text-[#FFE135] leading-none"
            >
              TODAY'S
              <br />
              FLAVOR BOARD
            </h2>

            <p className="font-nunito text-white/80 text-base leading-relaxed max-w-sm">
              We've got{' '}
              <strong className="text-white">{total} flavors</strong> available right now —
              rotating daily so there's always something new to try.
            </p>

            <Link
              href="/flavors"
              className="inline-flex items-center gap-2 font-nunito font-[800] text-sm px-5 py-2.5 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors group"
            >
              See Full Board
              <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </motion.div>

          {/* Right — flavor chip cloud */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2.5"
          >
            {preview.map((flavor) => (
              <FlavorChipPreview
                key={flavor.id}
                name={flavor.name}
                category={flavor.category}
              />
            ))}
            {total > 8 && (
              <motion.span
                variants={staggerItem}
                className="inline-flex items-center font-nunito font-[800] text-sm px-4 py-2 rounded-[99px] bg-white/10 text-white/60 border border-white/20"
              >
                +{total - 8} more
              </motion.span>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
