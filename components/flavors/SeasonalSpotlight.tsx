'use client'

// ============================================================
// SCOOPZZ! — Seasonal Spotlight Section
// ============================================================

import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'
import FlavorChip from '@/components/flavors/FlavorChip'
import { staggerContainer, staggerItem } from '@/lib/utils'
import type { Flavor } from '@/types/product'

interface SeasonalSpotlightProps {
  flavors: Flavor[]
}

export default function SeasonalSpotlight({ flavors }: SeasonalSpotlightProps) {
  if (flavors.length === 0) return null

  return (
    <section
      className="py-12 sm:py-14 overflow-hidden"
      style={{ backgroundColor: '#FF8C42' }}
      aria-labelledby="seasonal-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <span className="inline-flex items-center gap-1.5 font-nunito font-[800] text-[11px] uppercase tracking-widest bg-white/20 text-white px-3 py-1.5 rounded-[3px]">
              <Sparkles size={11} strokeWidth={2.5} />
              Limited Time Only
            </span>

            <h2
              id="seasonal-heading"
              className="font-display text-[52px] sm:text-[60px] text-white leading-none"
            >
              SEASONAL
              <br />
              SPOTLIGHT
            </h2>

            <p className="font-nunito text-white/80 text-base leading-relaxed max-w-sm">
              These flavors are here for a limited time — rotate with the seasons, gone
              before you know it. Grab 'em while you can.
            </p>

            <p className="font-nunito font-[700] text-xs text-white/60 uppercase tracking-widest">
              {flavors.length} special flavor{flavors.length > 1 ? 's' : ''} available now
            </p>
          </motion.div>

          {/* Right — flavor chips */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="flex flex-wrap gap-2.5"
          >
            {flavors.map((flavor) => (
              <motion.div key={flavor.id} variants={staggerItem}>
                <FlavorChip
                  flavor={flavor}
                  isSeasonal
                  size="lg"
                  className="bg-white/20 border-white/30 text-white shadow-sm"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
