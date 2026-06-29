'use client'

// ============================================================
// SCOOPZZ! — Mobile Nav Overlay
// ============================================================

import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

interface NavLink {
  href: string
  label: string
}

interface MobileNavProps {
  isOpen: boolean
  onClose: () => void
  links: NavLink[]
  currentPath: string
}

export default function MobileNav({
  isOpen,
  onClose,
  links,
  currentPath,
}: MobileNavProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Drawer */}
          <motion.div
            key="drawer"
            className="fixed top-16 left-0 right-0 z-40 bg-[#FF3EA5] lg:hidden overflow-hidden"
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {links.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.2 }}
                >
                  <Link
                    href={link.href}
                    onClick={onClose}
                    className={cn(
                      'block font-nunito font-[800] text-base px-4 py-3 rounded-[5px] transition-colors',
                      currentPath === link.href
                        ? 'bg-white/20 text-white'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    )}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              {/* Divider */}
              <div className="h-px bg-white/20 my-2" />

              {/* Admin links */}
              <div className="flex gap-2">
                <Link
                  href="/admin"
                  onClick={onClose}
                  className="flex-1 text-center font-nunito font-[700] text-xs py-2 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors"
                >
                  Admin
                </Link>
                <Link
                  href="/pos"
                  onClick={onClose}
                  className="flex-1 text-center font-nunito font-[700] text-xs py-2 rounded-[5px] bg-[#1A1A2E] text-[#FFE135] hover:bg-[#2a2a4e] transition-colors"
                >
                  POS Kasir
                </Link>
              </div>
            </nav>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
