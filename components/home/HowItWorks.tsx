'use client'

// ============================================================
// SCOOPZZ! — How It Works Section
// ============================================================

import Link from 'next/link'
import { motion } from 'framer-motion'
import { staggerContainer, staggerItem } from '@/lib/utils'

const STEPS = [
  {
    number: '01',
    icon: (
      <svg viewBox="0 0 48 48" width={40} height={40} fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="10" width="32" height="8" rx="3" fill="#FF3EA5" />
        <rect x="8" y="22" width="20" height="8" rx="3" fill="#FF3EA5" opacity="0.5" />
        <circle cx="36" cy="34" r="8" fill="#FFE135" />
        <path d="M33 34l2 2 4-4" stroke="#1A1A2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: 'Pick Your Format',
    description:
      'Cup, cone, sundae, milkshake, float, affogato, or ice cream sandwich — start by choosing how you want it.',
    color: '#FF3EA5',
  },
  {
    number: '02',
    icon: (
      <svg viewBox="0 0 48 48" width={40} height={40} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Three scoop balls */}
        <circle cx="16" cy="26" r="9" fill="#3DFFC0" />
        <circle cx="26" cy="20" r="10" fill="#FF3EA5" />
        <circle cx="36" cy="26" r="9" fill="#FFE135" />
        {/* Cone */}
        <path d="M16 34 L26 46 L36 34 Z" fill="#FFE135" opacity="0.8" />
      </svg>
    ),
    title: 'Build Your Scoop',
    description:
      'Choose 1, 2, or 3 scoops. Mix flavors across 5 categories — classic, fruity, indulgent, weird, or seasonal.',
    color: '#3DFFC0',
  },
  {
    number: '03',
    icon: (
      <svg viewBox="0 0 48 48" width={40} height={40} fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Card */}
        <rect x="6" y="12" width="36" height="26" rx="4" fill="#1A1A2E" />
        <rect x="6" y="18" width="36" height="5" fill="#FF3EA5" />
        <rect x="11" y="29" width="14" height="4" rx="2" fill="#FFE135" opacity="0.85" />
        {/* Checkmark badge */}
        <circle cx="35" cy="33" r="7" fill="#3DFFC0" />
        <path d="M32 33l2 2 4-4" stroke="#1A1A2E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    ),
    title: 'Checkout & Bayar',
    description:
      'Isi data diri, pilih metode bayar — QRIS, transfer, atau cash. Konfirmasi otomatis, langsung dapat struk!',
    color: '#FFE135',
  },
]

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 bg-[#FAFAFA]" aria-labelledby="how-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 sm:mb-14"
        >
          <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#FF3EA5] mb-2">
            Super Easy
          </p>
          <h2
            id="how-heading"
            className="font-display text-[48px] sm:text-[60px] text-[#1A1A2E] leading-none"
          >
            HOW TO ORDER
          </h2>
        </motion.div>

        {/* Steps */}
        <motion.div
          variants={staggerContainer}
          initial="initial"
          whileInView="animate"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8"
        >
          {STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              variants={staggerItem}
              className="relative"
            >
              {/* Connector line — desktop only */}
              {i < STEPS.length - 1 && (
                <div className="hidden md:block absolute top-10 left-[calc(100%_-_16px)] w-full h-px border-t-2 border-dashed border-[#E0E0E0] z-0" />
              )}

              <div className="card p-6 sm:p-8 space-y-4 relative z-10">
                {/* Step number */}
                <div className="flex items-center gap-3">
                  <span
                    className="font-display text-[40px] leading-none"
                    style={{ color: step.color }}
                  >
                    {step.number}
                  </span>
                  <div className="p-2 rounded-[8px] bg-[#FAFAFA]">
                    {step.icon}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-nunito font-[800] text-lg text-[#1A1A2E]">
                    {step.title}
                  </h3>
                  <p className="font-nunito text-sm text-[#1A1A2E]/60 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Accent bar */}
                <div
                  className="h-1 w-12 rounded-full"
                  style={{ backgroundColor: step.color }}
                />
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center mt-10 sm:mt-12"
        >
          <Link href="/builder" className="btn-primary text-sm px-8 py-3">
            Start Building Now →
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
