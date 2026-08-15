'use client'

// ============================================================
// SCOOPZZ! — Brand Story
// ============================================================

import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/utils'

const MILESTONES = [
  { year: '2022', label: 'Mulai dari booth pop-up di bazar lokal Depok.' },
  { year: '2023', label: 'Nambah ke 15 rasa, perkenalan konsep Scoop Builder.' },
  { year: '2024', label: 'Buka custom order — kue es krim, scoop box, dan catering.' },
  { year: '2025', label: 'Checkout online penuh dengan QRIS, transfer, dan cash on delivery. SCOOPZZ! makin premium.' },
]

export default function BrandStory() {
  return (
    <section className="py-16 sm:py-20 bg-[#EDE7DC]" aria-labelledby="story-heading">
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
              <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-2">
                CERITA KITA
              </p>
              <h2
                id="story-heading"
                className="font-display text-[48px] sm:text-[60px] text-[#191512] leading-[0.9]"
              >
                KAMI BIKIN
                <br />
                ES KRIM
                <br />
                BERANI.
              </h2>
            </div>

            <div className="space-y-4 font-sans text-[#191512]/85 text-[15px] leading-relaxed max-w-lg">
              <p>
                SCOOPZZ! lahir dari satu pertanyaan sederhana: kenapa es krim
                harus monoton? Vanila, cokelat, stroberi — rasa itu-itu aja
                di mana-mana. Kami bilang tidak.
              </p>
              <p>
                Kami mulai bereksperimen dengan rasa yang lebih mencerminkan
                diri kami —
                <strong className="text-[#191512] font-[700]"> Ube Coconut, Corn + Cheese, Salted Egg Yolk</strong>.
                Aneh? Iya. Enak? Pasti.
              </p>
              <p>
                Sekarang kami punya 34 menu dalam 7 format, Scoop Builder yang
                bisa dikustomisasi total, dan layanan catering yang sudah
                melayani pernikahan, bazar, dan acara korporat. Semua berawal
                dari booth kecil di Depok.
              </p>
              <p className="font-marker text-[#F2612F] text-base rotate-[-1deg]">
                Hidup terlalu singkat buat es krim yang membosankan.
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
            <p className="inline-block bg-[#191512] text-[#E7C44D] font-mono font-[700] text-[11px] tracking-widest px-3 py-1 rotate-[-1deg] mb-5">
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
                  <span className="font-display text-[28px] text-[#F2612F] leading-none">
                    {m.year}
                  </span>
                  {i < MILESTONES.length - 1 && (
                    <div className="w-0.5 h-8 bg-[#D4C9B5] mt-1" />
                  )}
                </div>

                {/* Content */}
                <div className="bg-[#F7F2E9] border-2 border-[#191512] rounded-[10px] px-4 py-3 flex-1 mt-1 shadow-[4px_4px_0_#191512]">
                  <p className="font-sans text-sm text-[#191512]/85 leading-relaxed">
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
