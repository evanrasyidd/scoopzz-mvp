'use client'

// ============================================================
// SCOOPZZ! — Navbar
// ============================================================

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { ShoppingBag, Menu, X } from 'lucide-react'
import { useCartStore } from '@/stores/cart.store'
import { cn } from '@/lib/utils'
import MobileNav from '@/components/layout/MobileNav'

const NAV_LINKS = [
  { href: '/menu',    label: 'Menu' },
  { href: '/flavors', label: 'Flavor Board' },
  { href: '/builder', label: 'Build Yours' },
  { href: '/custom',  label: 'Custom Order' },
  { href: '/about',   label: 'About' },
]

export default function Navbar() {
  const pathname = usePathname()
  const itemCount = useCartStore((s) => s.itemCount())
  const [mobileOpen, setMobileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile nav on route change
  useEffect(() => setMobileOpen(false), [pathname])

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-shadow duration-200',
          'bg-[#FF3EA5]',
          scrolled && 'shadow-[0_2px_16px_rgba(255,62,165,0.3)]'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link
            href="/"
            className="font-display text-[28px] text-[#FFE135] leading-none hover:opacity-90 transition-opacity"
          >
            SCOOPZZ!
          </Link>

          {/* Desktop links */}
          <ul className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'font-nunito font-[700] text-sm px-3 py-1.5 rounded-[5px] transition-colors',
                    pathname === link.href
                      ? 'bg-white/20 text-white'
                      : 'text-white/85 hover:text-white hover:bg-white/10'
                  )}
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          {/* Right side actions */}
          <div className="flex items-center gap-2">
            {/* Cart */}
            <Link
              href="/cart"
              className={cn(
                'relative flex items-center justify-center w-10 h-10 rounded-[5px] transition-colors',
                'bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e]'
              )}
              aria-label={`Cart — ${itemCount} items`}
            >
              <ShoppingBag size={18} />
              <AnimatePresence>
                {itemCount > 0 && (
                  <motion.span
                    key="badge"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className={cn(
                      'absolute -top-1.5 -right-1.5',
                      'bg-white text-[#FF3EA5] text-[10px] font-nunito font-[800]',
                      'w-5 h-5 rounded-full flex items-center justify-center',
                      'leading-none'
                    )}
                  >
                    {itemCount > 9 ? '9+' : itemCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </Link>

            {/* Mobile menu toggle */}
            <button
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-[5px] text-white hover:bg-white/10 transition-colors"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Toggle menu"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={mobileOpen ? 'close' : 'open'}
                  initial={{ opacity: 0, rotate: -90 }}
                  animate={{ opacity: 1, rotate: 0 }}
                  exit={{ opacity: 0, rotate: 90 }}
                  transition={{ duration: 0.15 }}
                >
                  {mobileOpen ? <X size={20} /> : <Menu size={20} />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Nav Overlay */}
      <MobileNav
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        links={NAV_LINKS}
        currentPath={pathname}
      />

      {/* Spacer */}
      <div className="h-16" />
    </>
  )
}
