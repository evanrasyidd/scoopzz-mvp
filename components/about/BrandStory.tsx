'use client'

// ============================================================
// SCOOPZZ! — Brand Story
// ============================================================

import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/utils'

const MILESTONES = [
  { year: '2022', label: 'Started as a pop-up booth at a local bazaar in Depok.' },
  { year: '2023', label: 'Expanded to 15 flavors, introduced the Scoop Builder concept.' },
  { year: '2024', label: 'Launched custom orders — ice cream cakes, boxes, and catering.' },
  { year: '2025', label: 'Full online checkout with QRIS, transfer, and cash on delivery. SCOOPZZ! goes premium.' },
]

export default function BrandStory() {
  return (
    <section className="py-16 sm:py-20 bg-[#FAFAFA]" aria-labelledby="story-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left — copy */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div>
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#FF3EA5] mb-2">
                Our Story
              </p>
              <h2
                id="story-heading"
                className="font-display text-[48px] sm:text-[60px] text-[#1A1A2E] leading-none"
              >
                WE MAKE
                <br />
                BOLD ICE
                <br />
                CREAM.
              </h2>
            </div>

            <div className="space-y-4 font-nunito text-[#1A1A2E]/65 text-[15px] leading-relaxed max-w-lg">
              <p>
                SCOOPZZ! was born out of one simple frustration: why is ice cream
                so boring? Vanilla, chocolate, strawberry — the same three flavors
                everywhere. We said no.
              </p>
              <p>
                We started experimenting with flavors that felt more like us —
                <strong className="text-[#1A1A2E] font-[700]"> Ube Coconut, Corn + Cheese, Salted Egg Yolk</strong>.
                Weird? Sure. Delicious? Absolutely.
              </p>
              <p>
                Now we've got 34 menu items across 7 formats, a fully customizable
                Scoop Builder, and a catering service that's been to weddings,
                bazaars, and corporate events. All started from a small booth in Depok.
              </p>
              <p className="font-nunito font-[800] text-[#FF3EA5] text-base">
                Life's too short for boring ice cream.
              </p>
            </div>
          </motion.div>

          {/* Right — milestones */}
          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="space-y-4"
          >
            <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/40 mb-5">
              Timeline
            </p>
            {MILESTONES.map((m, i) => (
              <motion.div
                key={m.year}
                variants={staggerItem}
                className="flex gap-5 items-start"
              >
                {/* Year */}
                <div className="flex flex-col items-center gap-0 flex-shrink-0">
                  <span className="font-display text-[28px] text-[#FF3EA5] leading-none">
                    {m.year}
                  </span>
                  {i < MILESTONES.length - 1 && (
                    <div className="w-0.5 h-8 bg-[#E0E0E0] mt-1" />
                  )}
                </div>

                {/* Content */}
                <div className="bg-white border border-[#E0E0E0] rounded-[10px] px-4 py-3 flex-1 mt-1">
                  <p className="font-nunito text-sm text-[#1A1A2E]/70 leading-relaxed">
                    {m.label}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
