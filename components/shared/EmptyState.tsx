'use client'

// ============================================================
// SCOOPZZ! — Empty State
// ============================================================

import { motion } from 'framer-motion'
import Link from 'next/link'
import IceCreamArt from '@/components/shared/IceCreamArt'
import { cn } from '@/lib/utils'

interface EmptyStateProps {
  title?: string
  description?: string
  action?: {
    label: string
    href?: string
    onClick?: () => void
  }
  className?: string
}

export default function EmptyState({
  title = 'Belum ada apa-apa',
  description = 'Sepertinya halaman ini masih kosong.',
  action,
  className,
}: EmptyStateProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className={cn(
        'flex flex-col items-center justify-center gap-4 py-20 px-6 text-center',
        className
      )}
    >
      <div className="w-28 h-28 opacity-80">
        <IceCreamArt color="#F2612F" variant={2} />
      </div>

      <div className="space-y-1">
        <h3 className="font-sans font-[800] text-lg text-[#191512]">
          {title}
        </h3>
        <p className="font-sans text-sm text-[#191512]/80 max-w-xs">
          {description}
        </p>
      </div>

      {action && (
        <>
          {action.href ? (
            <Link href={action.href} className="btn-primary">
              {action.label}
            </Link>
          ) : (
            <button onClick={action.onClick} className="btn-primary">
              {action.label}
            </button>
          )}
        </>
      )}
    </motion.div>
  )
}
