// ============================================================
// SCOOPZZ! — Utilities
// ============================================================

import { type ClassValue, clsx } from 'clsx'
import { twMerge } from 'tailwind-merge'

// ------------------------------------------------------------------
// Tailwind class merge
// ------------------------------------------------------------------

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

// ------------------------------------------------------------------
// Price formatting
// ------------------------------------------------------------------

/**
 * Format a price in IDR to compact display.
 * 35000 → "Rp 35K"
 * 1500000 → "Rp 1.5jt"
 */
export function formatPrice(amount: number): string {
  if (amount >= 1_000_000) {
    const jt = amount / 1_000_000
    return `Rp ${jt % 1 === 0 ? jt : jt.toFixed(1)}jt`
  }
  return `Rp ${Math.round(amount / 1000)}K`
}

/**
 * Format price in full IDR format for receipts.
 * 35000 → "Rp 35.000"
 */
export function formatPriceFull(amount: number): string {
  return `Rp ${amount.toLocaleString('id-ID')}`
}

// ------------------------------------------------------------------
// Order ID generator
// ------------------------------------------------------------------

export function generateOrderCode(): string {
  return `SCZ-${Date.now().toString(36).toUpperCase().slice(-6)}`
}

// ------------------------------------------------------------------
// Clipboard
// ------------------------------------------------------------------

export async function copyToClipboard(text: string): Promise<void> {
  if (typeof navigator === 'undefined') return
  await navigator.clipboard.writeText(text)
}

// ------------------------------------------------------------------
// Date helpers
// ------------------------------------------------------------------

export function formatDate(isoString: string): string {
  return new Date(isoString).toLocaleDateString('id-ID', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
}

export function formatTime(isoString: string): string {
  return new Date(isoString).toLocaleTimeString('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

export function isToday(isoString: string): boolean {
  const d = new Date(isoString)
  const now = new Date()
  return (
    d.getDate() === now.getDate() &&
    d.getMonth() === now.getMonth() &&
    d.getFullYear() === now.getFullYear()
  )
}

// ------------------------------------------------------------------
// Framer Motion variants
// ------------------------------------------------------------------

export const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.5, ease: 'easeOut' },
}

export const fadeIn = {
  initial: { opacity: 0 },
  whileInView: { opacity: 1 },
  viewport: { once: true },
  transition: { duration: 0.4 },
}

export const staggerContainer = {
  animate: {
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
}

export const staggerItem = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.4, ease: 'easeOut' },
}

export const scaleIn = {
  initial: { opacity: 0, scale: 0.92 },
  animate: { opacity: 1, scale: 1 },
  exit: { opacity: 0, scale: 0.92 },
  transition: { duration: 0.25, ease: 'easeOut' },
}

export const slideUp = {
  initial: { opacity: 0, y: 40 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: 40 },
  transition: { duration: 0.3, ease: 'easeOut' },
}

export const floatAnimation = {
  animate: {
    y: [0, -8, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}
