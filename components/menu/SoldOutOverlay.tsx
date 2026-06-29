'use client'

// ============================================================
// SCOOPZZ! — Sold Out Overlay
// ============================================================

import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

interface SoldOutOverlayProps {
  className?: string
}

export default function SoldOutOverlay({ className }: SoldOutOverlayProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className={cn(
        'absolute inset-0 z-10 flex items-center justify-center',
        'bg-white/75 backdrop-blur-[2px]',
        className
      )}
    >
      <div className="flex flex-col items-center gap-1">
        <span className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50 bg-[#E0E0E0] px-3 py-1.5 rounded-[3px]">
          Sold Out
        </span>
      </div>
    </motion.div>
  )
}
