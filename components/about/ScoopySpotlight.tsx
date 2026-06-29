'use client'

// ============================================================
// SCOOPZZ! — Scoopy Spotlight
// ============================================================

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ScoopyMascot from '@/components/shared/ScoopyMascot'

type Pose = 'wave' | 'celebrate' | 'sad' | 'default'

const POSES: { pose: Pose; label: string; desc: string }[] = [
  { pose: 'wave',      label: 'Wave',      desc: 'Greeting customers at the door.' },
  { pose: 'celebrate', label: 'Celebrate', desc: 'When your order is confirmed!' },
  { pose: 'sad',       label: 'Sad',       desc: 'When your fave flavor is sold out...' },
  { pose: 'default',   label: 'Chill',     desc: 'Just vibing with a cone.' },
]

export default function ScoopySpotlight() {
  const [activePose, setActivePose] = useState<Pose>('wave')

  return (
    <section className="bg-[#1A1A2E] py-16 sm:py-20 overflow-hidden" aria-labelledby="scoopy-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          {/* Left — copy */}
          <div className="space-y-6">
            <div>
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#3DFFC0] mb-2">
                Meet the Mascot
              </p>
              <h2
                id="scoopy-heading"
                className="font-display text-[48px] sm:text-[60px] text-[#FAFAFA] leading-none"
              >
                HEY,
                <br />
                I'M{' '}
                <span className="text-[#FF3EA5]">SCOOPY!</span>
              </h2>
            </div>

            <p className="font-nunito text-white/60 text-[15px] leading-relaxed max-w-md">
              SCOOPZZ!'s official mascot. I'm a scoop of ice cream with a cone for
              a body and way too much personality. I'm on every page, in every mood,
              and I absolutely will judge you if you order anything less than double scoop.
            </p>

            {/* Pose switcher */}
            <div className="space-y-3">
              <p className="font-nunito font-[800] text-xs uppercase tracking-widest text-white/30">
                Click to see my moods
              </p>
              <div className="flex flex-wrap gap-2">
                {POSES.map(({ pose, label }) => (
                  <button
                    key={pose}
                    onClick={() => setActivePose(pose)}
                    className={`font-nunito font-[800] text-xs px-3.5 py-2 rounded-[99px] border transition-colors ${
                      activePose === pose
                        ? 'bg-[#FF3EA5] border-[#FF3EA5] text-white'
                        : 'border-white/20 text-white/50 hover:border-white/40 hover:text-white'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
              <AnimatePresence mode="wait">
                <motion.p
                  key={activePose}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  className="font-nunito text-sm text-white/45 italic"
                >
                  "{POSES.find((p) => p.pose === activePose)?.desc}"
                </motion.p>
              </AnimatePresence>
            </div>
          </div>

          {/* Right — animated mascot */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Glow */}
              <div
                className="absolute inset-0 rounded-full scale-[0.6] translate-y-12 opacity-40"
                style={{
                  background: 'radial-gradient(circle, #FF3EA5 0%, transparent 70%)',
                  filter: 'blur(24px)',
                }}
              />
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePose}
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.25 }}
                >
                  <ScoopyMascot pose={activePose} size={240} animate />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
