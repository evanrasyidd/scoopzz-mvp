'use client'

// ============================================================
// SCOOPZZ! — What We Stand For
// ============================================================

import { motion } from 'framer-motion'
import { Wheat, Leaf, FlaskConical } from 'lucide-react'

const PILLARS = [
  {
    icon: <Wheat size={22} />,
    title: 'Bahan Asli',
    desc: 'Buah asli, butter asli, cream asli. Kalau nggak tahan disimpen di dapur kamu, nggak masuk batch kami.',
  },
  {
    icon: <Leaf size={22} />,
    title: 'Lokal Dulu',
    desc: 'Mangga dari petani lokal, kelapa dari Nusantara, pandan yang tumbuh dekat dari sini. Dukung produsen, bukan impor.',
  },
  {
    icon: <FlaskConical size={22} />,
    title: 'Nggak Ada Rasa Boring',
    desc: 'Corn + Cheese, Salted Egg Yolk, Ube Coconut. Kami uji kombinasi aneh biar kamu nggak pernah puas sama vanilla polos.',
  },
]

export default function ScoopySpotlight() {
  return (
    <section className="bg-[#191512] py-16 sm:py-20 overflow-hidden" aria-labelledby="principles-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="max-w-xl mb-12"
        >
          <p className="font-sans font-[800] text-xs uppercase tracking-widest text-[#E8557E] mb-2">
            Prinsip Kita
          </p>
          <h2
            id="principles-heading"
            className="font-display text-[44px] sm:text-[56px] text-[#EDE7DC] leading-none"
          >
            STANDAR
            <br />
            SCOOP
          </h2>
        </motion.div>

        {/* Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.12 }}
              className="border-t-2 border-[#F2612F] pt-6"
            >
              <div className="w-11 h-11 rounded-full bg-[#F2612F]/20 text-[#E7C44D] flex items-center justify-center mb-4">
                {p.icon}
              </div>
              <h3 className="font-display text-[26px] text-[#EDE7DC] mb-2">
                {p.title}
              </h3>
              <p className="font-sans text-sm text-white/60 leading-relaxed">
                {p.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}