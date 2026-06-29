'use client'

// ============================================================
// SCOOPZZ! — Scoopy Mascot (clean single-silhouette redesign)
// ============================================================

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface ScoopyMascotProps {
  pose?: 'wave' | 'celebrate' | 'sad' | 'default'
  size?: number
  animate?: boolean
  className?: string
}

// ------------------------------------------------------------------
// Shared body silhouette (cone + scoop) — single clean path per part
// ------------------------------------------------------------------

function Body({ scoopColor, droopy = false }: { scoopColor: string; droopy?: boolean }) {
  return (
    <>
      {/* Cone — single rounded triangle */}
      <path
        d="M58 122 L80 158 L102 122 Q102 116 96 116 L64 116 Q58 116 58 122 Z"
        fill="#FFE135"
        stroke="#E8C800"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Waffle texture — diagonal lines */}
      <path d="M66 124 L88 146 M74 122 L98 138 M62 130 L80 152" stroke="#E8C800" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />

      {/* Scoop — single dome silhouette, soft-serve peak */}
      <path
        d={
          droopy
            ? 'M48 118 C46 96 54 76 68 66 C72 62 76 60 80 60 C84 60 88 62 92 66 C106 76 114 96 112 118 C112 122 108 124 80 124 C52 124 48 122 48 118 Z'
            : 'M48 118 C46 92 56 70 72 60 C75 54 78 50 80 48 C82 50 85 54 88 60 C104 70 114 92 112 118 C112 122 108 124 80 124 C52 124 48 122 48 118 Z'
        }
        fill={scoopColor}
        stroke="rgba(26,26,46,0.15)"
        strokeWidth="2"
      />

      {/* Shine highlight — single flat shape, no gradient */}
      <ellipse cx="64" cy="80" rx="8" ry="14" fill="white" opacity="0.18" transform="rotate(-18 64 80)" />
    </>
  )
}

// ------------------------------------------------------------------
// Pose: Wave
// ------------------------------------------------------------------

function WavePose() {
  return (
    <>
      <Body scoopColor="#FF3EA5" />

      {/* Eyes */}
      <circle cx="69" cy="94" r="4.5" fill="#1A1A2E" />
      <circle cx="91" cy="94" r="4.5" fill="#1A1A2E" />
      <circle cx="70.5" cy="92.3" r="1.3" fill="white" />
      <circle cx="92.5" cy="92.3" r="1.3" fill="white" />

      {/* Smile */}
      <path d="M69 104 Q80 112 91 104" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Cheeks */}
      <ellipse cx="61" cy="100" rx="5" ry="3" fill="#1A1A2E" opacity="0.12" />
      <ellipse cx="99" cy="100" rx="5" ry="3" fill="#1A1A2E" opacity="0.12" />

      {/* Resting arm (left) */}
      <path d="M54 110 Q40 116 34 124" stroke="#FF3EA5" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="32" cy="126" r="7" fill="#FF3EA5" />

      {/* Waving arm (right) */}
      <motion.g
        style={{ originX: '106px', originY: '108px' }}
        animate={{ rotate: [-8, 18, -8] }}
        transition={{ duration: 1.1, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M106 108 Q124 92 130 76" stroke="#FF3EA5" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="132" cy="73" r="7" fill="#FF3EA5" />
      </motion.g>
    </>
  )
}

// ------------------------------------------------------------------
// Pose: Celebrate
// ------------------------------------------------------------------

function CelebratePose() {
  return (
    <>
      <Body scoopColor="#3DFFC0" />

      {/* Happy squint eyes */}
      <path d="M63 92 Q69 86 75 92" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
      <path d="M85 92 Q91 86 97 92" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Big open smile */}
      <path d="M66 102 Q80 118 94 102 Q80 110 66 102 Z" fill="#1A1A2E" opacity="0.85" />

      {/* Cheeks */}
      <ellipse cx="60" cy="98" rx="5.5" ry="3.5" fill="#FF3EA5" opacity="0.3" />
      <ellipse cx="100" cy="98" rx="5.5" ry="3.5" fill="#FF3EA5" opacity="0.3" />

      {/* Both arms raised */}
      <motion.g
        style={{ originX: '52px', originY: '108px' }}
        animate={{ rotate: [-10, 8, -10] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M52 108 Q36 92 28 74" stroke="#3DFFC0" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="26" cy="71" r="7" fill="#3DFFC0" />
      </motion.g>
      <motion.g
        style={{ originX: '108px', originY: '108px' }}
        animate={{ rotate: [10, -8, 10] }}
        transition={{ duration: 0.7, repeat: Infinity, ease: 'easeInOut' }}
      >
        <path d="M108 108 Q124 92 132 74" stroke="#3DFFC0" strokeWidth="9" strokeLinecap="round" fill="none" />
        <circle cx="134" cy="71" r="7" fill="#3DFFC0" />
      </motion.g>

      {/* Confetti */}
      <motion.text x="18" y="48" fontSize="13" animate={{ opacity: [0, 1, 0], y: [48, 28, 48] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0 }}>⭐</motion.text>
      <motion.text x="124" y="38" fontSize="11" animate={{ opacity: [0, 1, 0], y: [38, 18, 38] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.4 }}>✨</motion.text>
      <motion.text x="130" y="80" fontSize="10" animate={{ opacity: [0, 1, 0], y: [80, 60, 80] }} transition={{ duration: 1.6, repeat: Infinity, delay: 0.8 }}>🎉</motion.text>
    </>
  )
}

// ------------------------------------------------------------------
// Pose: Sad
// ------------------------------------------------------------------

function SadPose() {
  return (
    <>
      <Body scoopColor="#D8D8D8" droopy />

      {/* Worried brows */}
      <path d="M61 84 Q67 80 73 84" stroke="#999999" strokeWidth="2" strokeLinecap="round" fill="none" />
      <path d="M87 84 Q93 80 99 84" stroke="#999999" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <circle cx="69" cy="94" r="4.5" fill="#888888" />
      <circle cx="91" cy="94" r="4.5" fill="#888888" />
      <circle cx="70.5" cy="92.3" r="1.3" fill="white" />
      <circle cx="92.5" cy="92.3" r="1.3" fill="white" />

      {/* Sad mouth */}
      <path d="M69 110 Q80 102 91 110" stroke="#888888" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Tear */}
      <motion.path
        d="M68 99 Q65 105 68 109 Q71 105 68 99 Z"
        fill="#AEDFFF"
        animate={{ y: [0, 14, 0], opacity: [1, 0, 1] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeIn' }}
      />

      {/* Drooping arms */}
      <path d="M54 112 Q42 124 38 136" stroke="#D8D8D8" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="36" cy="138" r="7" fill="#D8D8D8" />
      <path d="M106 112 Q118 124 122 136" stroke="#D8D8D8" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="124" cy="138" r="7" fill="#D8D8D8" />
    </>
  )
}

// ------------------------------------------------------------------
// Pose: Default
// ------------------------------------------------------------------

function DefaultPose() {
  return (
    <>
      <Body scoopColor="#FF3EA5" />

      {/* Eyes */}
      <circle cx="69" cy="94" r="4.5" fill="#1A1A2E" />
      <circle cx="91" cy="94" r="4.5" fill="#1A1A2E" />
      <circle cx="70.5" cy="92.3" r="1.3" fill="white" />
      <circle cx="92.5" cy="92.3" r="1.3" fill="white" />

      {/* Neutral smile */}
      <path d="M71 104 Q80 109 89 104" stroke="#1A1A2E" strokeWidth="2.5" strokeLinecap="round" fill="none" />

      {/* Cheeks */}
      <ellipse cx="61" cy="100" rx="5" ry="3" fill="#1A1A2E" opacity="0.1" />
      <ellipse cx="99" cy="100" rx="5" ry="3" fill="#1A1A2E" opacity="0.1" />

      {/* Relaxed arms at sides */}
      <path d="M52 110 Q40 118 36 128" stroke="#FF3EA5" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="34" cy="130" r="7" fill="#FF3EA5" />
      <path d="M108 110 Q120 118 124 128" stroke="#FF3EA5" strokeWidth="9" strokeLinecap="round" fill="none" />
      <circle cx="126" cy="130" r="7" fill="#FF3EA5" />
    </>
  )
}

// ------------------------------------------------------------------
// Main Component
// ------------------------------------------------------------------

export default function ScoopyMascot({
  pose = 'default',
  size = 120,
  animate = true,
  className,
}: ScoopyMascotProps) {
  const poses = {
    wave: <WavePose />,
    celebrate: <CelebratePose />,
    sad: <SadPose />,
    default: <DefaultPose />,
  }

  return (
    <motion.div
      className={cn('inline-block select-none', className)}
      style={{ width: size, height: size }}
      animate={animate ? { y: [0, -7, 0] } : undefined}
      transition={animate ? { duration: 3, repeat: Infinity, ease: 'easeInOut' } : undefined}
    >
      <svg
        viewBox="0 0 160 170"
        width={size}
        height={size}
        xmlns="http://www.w3.org/2000/svg"
        aria-label={`Scoopy mascot – ${pose} pose`}
        role="img"
      >
        {poses[pose]}
      </svg>
    </motion.div>
  )
}
