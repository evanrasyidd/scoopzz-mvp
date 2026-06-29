'use client'

// ============================================================
// SCOOPZZ! — Admin Password Gate
// ============================================================

import { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, Eye, EyeOff, ArrowRight } from 'lucide-react'
import { checkPassword, setAuth } from '@/lib/admin-auth'
import ScoopyMascot from '@/components/shared/ScoopyMascot'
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
      setError('Wrong password. Try again.')
      setValue('')
      setShaking(true)
      setTimeout(() => setShaking(false), 500)
      inputRef.current?.focus()
    }
  }

  const roleLabel = role === 'admin' ? 'Admin Panel' : 'POS Kasir'
  const hint      = role === 'admin' ? 'scoopzz2024' : 'scoopzz2024'

  return (
    <div className="min-h-screen bg-[#1A1A2E] flex flex-col items-center justify-center px-4 py-16">
      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8 text-center"
      >
        <h1 className="font-display text-[48px] text-[#FFE135] leading-none">SCOOPZZ!</h1>
        <p className="font-nunito text-white/40 text-sm mt-1">{roleLabel}</p>
      </motion.div>

      {/* Scoopy */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.1 }}
        className="mb-6"
      >
        <ScoopyMascot pose={error ? 'sad' : 'default'} size={100} animate />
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
            <div className="w-8 h-8 rounded-[8px] bg-[#FF3EA5]/10 flex items-center justify-center">
              <Lock size={15} className="text-[#FF3EA5]" />
            </div>
            <div>
              <p className="font-nunito font-[800] text-sm text-[#1A1A2E]">Password Required</p>
              <p className="font-nunito text-xs text-[#1A1A2E]/45">Enter {roleLabel} password</p>
            </div>
          </div>

          {/* Input */}
          <div className="relative">
            <input
              ref={inputRef}
              type={showPw ? 'text' : 'password'}
              value={value}
              onChange={(e) => { setValue(e.target.value); setError('') }}
              placeholder="Enter password…"
              autoFocus
              className="w-full pr-10 pl-4 py-3 rounded-[8px] border-2 border-[#E0E0E0] font-nunito text-sm text-[#1A1A2E] placeholder:text-[#1A1A2E]/30 focus:outline-none focus:border-[#FF3EA5] transition-colors"
            />
            <button
              type="button"
              onClick={() => setShowPw((v) => !v)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#1A1A2E]/30 hover:text-[#FF3EA5] transition-colors"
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
                className="font-nunito text-xs text-[#FF3EA5]"
              >
                {error}
              </motion.p>
            )}
          </AnimatePresence>

          {/* Submit */}
          <button
            type="submit"
            disabled={!value.trim()}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-[5px] font-nunito font-[800] text-sm bg-[#FF3EA5] text-white hover:bg-[#e0348e] disabled:bg-[#F0F0F0] disabled:text-[#BBBBBB] transition-colors"
          >
            Enter {roleLabel}
            <ArrowRight size={14} />
          </button>

          {/* Demo hint */}
          <p className="font-nunito text-center text-[11px] text-[#1A1A2E]/30">
            Demo password:{' '}
            <button
              type="button"
              onClick={() => setValue(hint)}
              className="text-[#FF3EA5] hover:underline font-[700]"
            >
              {hint}
            </button>
          </p>
        </motion.form>

        {/* Back link */}
        <div className="text-center mt-4">
          <a
            href="/"
            className="font-nunito text-xs text-white/30 hover:text-white/60 transition-colors"
          >
            ← Back to site
          </a>
        </div>
      </motion.div>
    </div>
  )
}
