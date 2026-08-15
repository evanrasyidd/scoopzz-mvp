'use client'

// ============================================================
// SCOOPZZ! — Admin Layout (Password Gate)
// ============================================================

import { useState, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { LayoutDashboard, LogOut, Monitor } from 'lucide-react'
import { isAuthenticated, clearAuth } from '@/lib/admin-auth'
import AdminPassword from '@/components/admin/AdminPassword'
import { cn } from '@/lib/utils'


const NAV_LINKS = [
  { href: '/admin', label: 'Admin Panel', icon: <LayoutDashboard size={16} /> },
  { href: '/pos',   label: 'POS Kasir',  icon: <Monitor size={16} /> },
]

function AdminShell({ children, role }: { children: React.ReactNode; role: 'admin' | 'pos' }) {
  const pathname = usePathname()

  function handleLogout() {
    clearAuth(role)
    window.location.reload()
  }

  return (
    <div className="min-h-screen bg-[#EDE7DC]">
      {/* Top nav */}
      <header className="bg-[#191512] h-12 flex items-center px-4 sm:px-6 gap-4 fixed top-0 left-0 right-0 z-40 border-b-2 border-[#F2612F]">
        {/* Logo */}
        <span className="font-display text-[22px] text-[#E7C44D] leading-none">
          SCOOPZZ!
        </span>
        <span className="font-mono font-[700] text-[10px] tracking-widest text-white/25 border border-white/15 px-2 py-0.5 rounded-[8px]">
          {role === 'admin' ? 'ADMIN' : 'POS'}
        </span>

        <div className="flex-1" />

        {/* Nav links */}
        <nav className="hidden sm:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                'flex items-center gap-1.5 font-sans font-[700] text-xs px-3 py-1.5 rounded-[10px] transition-colors',
                pathname === link.href
                  ? 'bg-white/15 text-white'
                  : 'text-white/50 hover:text-white hover:bg-white/10'
              )}
            >
              {link.icon}
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center gap-1.5 font-sans font-[700] text-xs text-white/40 hover:text-[#F2612F] transition-colors"
        >
          <LogOut size={13} />
          <span className="hidden sm:inline">Keluar</span>
        </button>
      </header>

      {/* Spacer */}
      <div className="h-12" />

      {/* Content */}
      <main>{children}</main>
    </div>
  )
}

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const role: 'admin' | 'pos' = pathname.startsWith('/pos') ? 'pos' : 'admin'

  const [authed, setAuthed]     = useState(false)
  const [checking, setChecking] = useState(true)

  useEffect(() => {
    setAuthed(isAuthenticated(role))
    setChecking(false)
  }, [role])

  if (checking) {
    return (
      <div className="min-h-screen bg-[#191512] flex items-center justify-center">
        <span className="font-display text-[32px] text-[#E7C44D] animate-pulse">SCOOPZZ!</span>
      </div>
    )
  }

  if (!authed) {
    return (
      <AdminPassword
        role={role}
        onSuccess={() => setAuthed(true)}
      />
    )
  }

  return <AdminShell role={role}>{children}</AdminShell>
}
