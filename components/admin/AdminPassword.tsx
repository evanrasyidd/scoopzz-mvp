'use client'

// ============================================================
// SCOOPZZ! — Admin Password Gate
// ============================================================

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { checkPassword, setAuth } from '@/lib/admin-auth'
import type { AdminRole } from '@/types/admin'

interface AdminPasswordProps {
  role: AdminRole
  onSuccess: () => void
}

export default function AdminPassword({ role, onSuccess }: AdminPasswordProps) {
  const [value, setValue]       = useState('')
  const [error, setError]       = useState('')
  const [showPw, setShowPw]     = useState(false)
  const [shaking, setShaking]   = useState(false)
  const inputRef                = useRef<HTMLInputElement>(null)

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!value.trim()) return

    if (checkPassword(value, role)) {
      setAuth(role)
      onSuccess()
    } else {
      setError('Password salah. Coba lagi.')
      setValue('')
      setShaking(true)
      setTimeout(() => setShaking(false), 500)
      inputRef.current?.focus()
    }
  }

  const roleLabel = role === 'admin' ? 'Admin Panel' : 'POS Kasir'
  const hint      = role === 'admin' ? 'scoopzz2024' : 'scoopzz2024'

  return (
    <div className="min-h-screen bg-[#191512] flex flex-col items-center justify-center px-4 py-16">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="font-display text-[48px] text-[#E7C44D] leading-none">SCOOPZZ!</h1>
        <p className="font-sans text-white/40 text-sm mt-1">{roleLabel}</p>
      </motion.div>

      {/* Icon */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6 flex items-center justify-center gap-2"
      >
        <motion.div
          animate={{ rotate: error ? [-8, 8, -6, 6, 0] : 0 }}
          transition={{ duration: 0.45 }}
          className="w-14 h-14 rounded-full bg-[#F2612F]/15 flex items-center justify-center"
        >
          <Lock size={22} className="text-[#E7C44D]" />
        </motion.div>
      </motion.div>

      {/* Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="w-full max-w-sm"
      >
        <motion.form
          onSubmit={handleSubmit}
          animate={shaking ? { x: [-8, 8, -6, 6, -4, 4, 0] } : { x: 0 }}
          transition={{ duration: 0.45 }}
          className="bg-white rounded-[16px] p-6 space-y-4"
        >
          <div className="flex items-center gap-2.5 mb-2">
            <div className="w-8 h-8 rounded-[12px] bg-[#F2612F]/10 flex items-center justify-center">
              <Lock size={15} className="text-[#F2612F]" />
            </div>
            <div>
              <p className="font-sans font-[800] text-sm text-[#191512]">Password Dibutuhkan</p>
              <p className="font-sans text-xs text-[#191512]/75">Masukkan password {roleLabel}</p>
            </div>
          </div>

          {/* Input */}
          <div className="relative">
            <input
              ref={inputRef}
              type={showPw ? 'text' : 'password'}
              value={value}
              onChange={(e) => { setValue(e.target.value); setError('') }}
              placeholder="Masukkan password…"
              autoFocus
              className="w-full pr-10 pl-4 py-3 rounded-[12px] border-2 border-[#D4C9B5] font-sans text-sm text-[#191512] placeholder:text-[#191512]/50 focus:outline-none focus:border-[#F2612F] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#191512]/60 hover:text-[#F2612F] transition-colors"
            >
              {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>

          {/* Error */}
          <AnimatePresence>
            {error && (
              <motion.p
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="font-sans text-xs text-[#F2612F]"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Submit */}
          <button
            type="submit"
            disabled={!value.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-[10px] font-sans font-[800] text-sm bg-[#F2612F] text-white hover:bg-[#D1541D] disabled:bg-[#EFE6D4] disabled:text-[#9E8D74] transition-colors"
          >
            Masuk {roleLabel}
            <ArrowRight size={14} />
          </button>

          {/* Demo hint */}
          <p className="font-sans text-center text-[11px] text-[#191512]/60">
            Password demo:{' '}
            <button
              type="button"
              onClick={() => setValue(hint)}
              className="text-[#F2612F] hover:underline font-[700]"
            >
              {hint}
            </button>
          </p>
        </motion.form>

        {/* Back link */}
        <div className="text-center mt-4">
          <a
            href="/"
            className="font-sans text-xs text-white/30 hover:text-white/60 transition-colors"
          >
            ← Kembali ke situs
          </a>
        </div>
      </motion.div>
    </div>
  )
}
