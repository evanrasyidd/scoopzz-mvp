'use client'

// ============================================================
// SCOOPZZ! — Location Info
// ============================================================

import { motion } from 'framer-motion'
import { MapPin, Clock, Instagram, Phone } from 'lucide-react'
import { staggerContainer, staggerItem } from '@/lib/utils'

const HOURS = [
  { day: 'Senin – Jumat', time: '13.00 – 22.00 WIB' },
  { day: 'Sabtu – Minggu', time: '11.00 – 22.30 WIB' },
  { day: 'Hari Libur', time: '11.00 – 23.00 WIB' },
]

export default function LocationInfo() {
  return (
    <section className="section-lemon py-14 sm:py-16" aria-labelledby="location-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-10"
        >
          <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50 mb-2">
            Find Us
          </p>
          <h2
            id="location-heading"
            className="font-display text-[48px] sm:text-[56px] text-[#1A1A2E] leading-none"
          >
            COME SAY HI
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Address */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0 }}
            className="bg-[#1A1A2E] rounded-[12px] p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-[8px] bg-[#FF3EA5]/20 flex items-center justify-center">
              <MapPin size={20} className="text-[#FF3EA5]" />
            </div>
            <div className="space-y-1">
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40">
                Alamat
              </p>
              <p className="font-nunito font-[700] text-base text-white leading-relaxed">
                Jl. Rasa Enak No. 7<br />
                Beji, Depok<br />
                Jawa Barat 16421
              </p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex font-nunito font-[700] text-xs text-[#3DFFC0] hover:text-white transition-colors underline underline-offset-2"
            >
              Buka di Google Maps →
            </a>
          </motion.div>

          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 }}
            className="bg-[#1A1A2E] rounded-[12px] p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-[8px] bg-[#FFE135]/20 flex items-center justify-center">
              <Clock size={20} className="text-[#FFE135]" />
            </div>
            <div className="space-y-1">
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40 mb-3">
                Jam Buka
              </p>
              <div className="space-y-2">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between gap-3">
                    <span className="font-nunito text-sm text-white/60">{h.day}</span>
                    <span className="font-nunito font-[700] text-sm text-white whitespace-nowrap">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.16 }}
            className="bg-[#1A1A2E] rounded-[12px] p-6 space-y-4"
          >
            <div className="w-10 h-10 rounded-[8px] bg-[#3DFFC0]/20 flex items-center justify-center">
              <Instagram size={20} className="text-[#3DFFC0]" />
            </div>
            <div className="space-y-1">
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/40 mb-3">
                Kontak
              </p>
              <div className="space-y-3">
                <a
                  href="https://instagram.com/scoopzz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 group"
                >
                  <Instagram size={15} className="text-[#FF3EA5]" />
                  <span className="font-nunito font-[700] text-sm text-white group-hover:text-[#FF3EA5] transition-colors">
                    @scoopzz
                  </span>
                </a>
                <div className="flex items-center gap-2.5">
                  <Instagram size={15} className="text-[#3DFFC0]" />
                  <span className="font-nunito font-[700] text-sm text-white">
                    Follow buat update & promo
                  </span>
                </div>
              </div>
            </div>
            <p className="font-nunito text-xs text-white/35 leading-relaxed">
              Mau order? Langsung checkout online di menu — gampang & cepat.
            </p>
          </motion.div>
        </div>

        {/* Map placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-5 h-[200px] rounded-[12px] bg-[#1A1A2E]/10 border-2 border-[#1A1A2E]/10 flex items-center justify-center overflow-hidden relative"
        >
          {/* Fake map grid */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: 'linear-gradient(#1A1A2E 1px, transparent 1px), linear-gradient(90deg, #1A1A2E 1px, transparent 1px)',
              backgroundSize: '40px 40px',
            }}
          />
          <div className="relative flex flex-col items-center gap-2">
            <div className="w-8 h-8 bg-[#FF3EA5] rounded-full flex items-center justify-center shadow-lg">
              <MapPin size={16} className="text-white" />
            </div>
            <span className="font-nunito font-[800] text-sm text-[#1A1A2E] bg-white px-3 py-1 rounded-[99px] shadow-sm">
              SCOOPZZ! — Depok
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
