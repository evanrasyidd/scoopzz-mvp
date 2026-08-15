'use client'

// ============================================================
// SCOOPZZ! — Price Tag
// ============================================================

import { cn } from '@/lib/utils'
import { formatPrice } from '@/lib/utils'

interface PriceTagProps {
  amount: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'default' | 'lemon' | 'white'
  prefix?: string
  className?: string
}

export default function PriceTag({
  amount,
  size = 'md',
  variant = 'default',
  prefix,
  className,
}: PriceTagProps) {
  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-xl',
  }

  const variantClasses = {
    default: 'text-[#191512]',
    lemon:   'text-[#E7C44D]',
    white:   'text-white',
  }

  return (
    <span
      className={cn(
        'font-sans font-[800] tabular-nums',
        sizeClasses[size],
        variantClasses[variant],
        className
      )}
    >
      {prefix && <span className="mr-0.5">{prefix}</span>}
      {formatPrice(amount)}
    </span>
  )
}
