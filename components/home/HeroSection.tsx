'use client'

// ============================================================
// SCOOPZZ! — Hero Section
// ============================================================

import Link from 'next/link'
import { motion } from 'framer-motion'
import ScoopyMascot from '@/components/shared/ScoopyMascot'

const containerVariants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  show:   { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

export default function HeroSection() {
  return (
    <section
      className="relative min-h-[100svh] bg-[#FF3EA5] flex items-center overflow-hidden"
      aria-label="Hero"
    >
      {/* Background blobs — pure CSS, no gradients visible as bands */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        {/* Lemon circle top-right */}
        <div
          className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full opacity-20"
          style={{ backgroundColor: '#FFE135' }}
        />
        {/* Mint circle bottom-left */}
        <div
          className="absolute -bottom-20 -left-20 w-[320px] h-[320px] rounded-full opacity-15"
          style={{ backgroundColor: '#3DFFC0' }}
        />
        {/* Dark dot pattern */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'radial-gradient(#1A1A2E 1px, transparent 1px)',
            backgroundSize: '28px 28px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          {/* Left — text */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="flex flex-col gap-6"
          >
            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="font-display text-[72px] sm:text-[88px] lg:text-[96px] text-[#FFE135] leading-[0.92] tracking-wide"
            >
              LIFE'S TOO
              <br />
              SHORT FOR
              <br />
              <span className="text-white">BORING</span>
              <br />
              ICE CREAM.
            </motion.h1>

            {/* Tagline */}
            <motion.p
              variants={itemVariants}
              className="font-nunito text-white/80 text-base sm:text-lg max-w-md leading-relaxed"
            >
              Build your perfect scoop, explore bold flavors, or go full custom.
              Checkout online — easy, fast, secure.
            </motion.p>

            {/* CTAs */}
            <motion.div
              variants={itemVariants}
              className="flex flex-wrap gap-3"
            >
              <Link
                href="/builder"
                className="font-nunito font-[800] text-sm px-6 py-3 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors"
              >
                Build Your Scoop →
              </Link>
              <Link
                href="/menu"
                className="font-nunito font-[800] text-sm px-6 py-3 rounded-[5px] border-2 border-white text-white hover:bg-white hover:text-[#FF3EA5] transition-colors"
              >
                See Menu
              </Link>
            </motion.div>

            {/* Social proof micro-copy */}
            <motion.p
              variants={itemVariants}
              className="font-nunito text-white/50 text-xs"
            >
              Follow{' '}
              <a
                href="https://instagram.com/scoopzz"
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/80 hover:text-white underline underline-offset-2 transition-colors"
              >
                @scoopzz
              </a>{' '}
              for daily flavor drops
            </motion.p>
          </motion.div>

          {/* Right — Scoopy squad */}
          <motion.div
            initial={{ opacity: 0, x: 40, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.3, ease: 'easeOut' }}
            className="flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[480px] h-[380px] sm:h-[420px]">
              {/* Glow ring behind mascots */}
              <div
                className="absolute inset-0 rounded-full scale-75 translate-y-8"
                style={{
                  background: 'radial-gradient(circle, rgba(255,225,53,0.3) 0%, transparent 70%)',
                }}
              />

              {/* Back-left mascot — sad, smaller, faded */}
              <motion.div
                className="absolute left-0 sm:left-4 bottom-2 z-0"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
              >
                <ScoopyMascot pose="sad" size={110} animate={false} className="opacity-70" />
              </motion.div>

              {/* Back-right mascot — celebrate, smaller, faded */}
              <motion.div
                className="absolute right-0 sm:right-2 top-2 z-0"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
              >
                <ScoopyMascot pose="celebrate" size={120} animate={false} className="opacity-80" />
              </motion.div>

              {/* Main mascot — wave, big, centered */}
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <ScoopyMascot pose="wave" size={340} animate />
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom hard cut border */}
      <div className="absolute bottom-0 left-0 right-0 h-3 bg-[#FAFAFA]" />
    </section>
  )
}
