'use client'

// ============================================================
// SCOOPZZ! — Magnetic Button (grunge hover interaction)
// ============================================================

import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '@/lib/gsap'
import { cn } from '@/lib/utils'

interface MagneticButtonProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  strength?: number
}

export default function MagneticButton({
  children,
  className,
  onClick,
  strength = 0.35,
}: MagneticButtonProps) {
  const el = useRef<HTMLButtonElement>(null)

  useGSAP(
    () => {
      const btn = el.current
      if (!btn) return
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reduced || !window.matchMedia('(pointer: fine)').matches) return

      const xTo = gsap.quickTo(btn, 'x', { duration: 0.35, ease: 'power3.out' })
      const yTo = gsap.quickTo(btn, 'y', { duration: 0.35, ease: 'power3.out' })

      const move = (e: MouseEvent) => {
        const rect = btn.getBoundingClientRect()
        xTo((e.clientX - (rect.left + rect.width / 2)) * strength)
        yTo((e.clientY - (rect.top + rect.height / 2)) * strength)
      }
      const leave = () => {
        xTo(0)
        yTo(0)
      }

      btn.addEventListener('mousemove', move)
      btn.addEventListener('mouseleave', leave)
      return () => {
        btn.removeEventListener('mousemove', move)
        btn.removeEventListener('mouseleave', leave)
      }
    },
    { scope: el }
  )

  return (
    <button
      ref={el}
      onClick={onClick}
      className={cn('will-change-transform', className)}
      style={{ display: 'inline-flex' }}
    >
      {children}
    </button>
  )
}