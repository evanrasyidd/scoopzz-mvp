'use client'

// ============================================================
// SCOOPZZ! — Empty State
// ============================================================

import { motion } from 'framer-motion'
import Link from 'next/link'
import ScoopyMascot from '@/components/shared/ScoopyMascot'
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
  title = 'Nothing here yet',
  description = 'Looks like this is empty.',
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
      <ScoopyMascot pose="sad" size={100} animate />

      <div className="space-y-1">
        <h3 className="font-nunito font-[800] text-lg text-[#1A1A2E]">
          {title}
        </h3>
        <p className="font-nunito text-sm text-[#1A1A2E]/60 max-w-xs">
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
