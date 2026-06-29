'use client'

// ============================================================
// SCOOPZZ! — Custom Order Banner
// ============================================================

import Link from 'next/link'
import { motion } from 'framer-motion'
import { Cake, Package, Tent } from 'lucide-react'

const CUSTOM_TYPES = [
  { icon: <Cake size={20} />,    label: 'Ice Cream Cake' },
  { icon: <Package size={20} />, label: 'Scoop Box' },
  { icon: <Tent size={20} />,    label: 'Catering Booth' },
]

export default function CustomOrderBanner() {
  return (
    <section className="section-lemon py-14 sm:py-16" aria-labelledby="custom-banner-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left — text */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <span className="inline-flex font-nunito font-[800] text-[11px] uppercase tracking-widest bg-[#1A1A2E]/10 text-[#1A1A2E] px-3 py-1.5 rounded-[3px]">
              Special Occasions
            </span>

            <h2
              id="custom-banner-heading"
              className="font-display text-[52px] sm:text-[64px] text-[#1A1A2E] leading-none"
            >
              PLANNING
              <br />
              SOMETHING
              <br />
              SPECIAL?
            </h2>

            <p className="font-nunito text-[#1A1A2E]/70 text-base leading-relaxed max-w-md">
              Ice cream cakes, scoop boxes for gatherings, or a full catering booth
              for your event. We do it all — just fill out the form.
            </p>

            <Link
              href="/custom"
              className="inline-flex items-center gap-2 font-nunito font-[800] text-sm px-6 py-3 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors"
            >
              Explore Custom Orders →
            </Link>
          </motion.div>

          {/* Right — type chips */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-3"
          >
            {CUSTOM_TYPES.map((type, i) => (
              <motion.div
                key={type.label}
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 + i * 0.1, duration: 0.4 }}
                className="flex items-center gap-4 bg-[#1A1A2E]/8 border border-[#1A1A2E]/12 rounded-[12px] px-5 py-4"
              >
                <div className="p-2.5 rounded-[8px] bg-[#1A1A2E] text-[#FFE135]">
                  {type.icon}
                </div>
                <span className="font-nunito font-[800] text-base text-[#1A1A2E]">
                  {type.label}
                </span>
              </motion.div>
            ))}

            <p className="font-nunito text-xs text-[#1A1A2E]/50 text-center mt-1">
              Starting from Rp 180K · Isi formulir permintaan
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
