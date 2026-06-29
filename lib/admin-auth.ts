// ============================================================
// SCOOPZZ! — Admin Authentication
// Uses sessionStorage — clears on tab/window close
// ============================================================

import type { AdminRole } from '@/types/admin'

// ------------------------------------------------------------------
// Config
// ------------------------------------------------------------------

const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD ?? ''
const POS_PASSWORD   = process.env.NEXT_PUBLIC_POS_PASSWORD   ?? ''

const STORAGE_KEYS: Record<AdminRole, string> = {
  admin: 'scoopzz_admin_auth',
  pos:   'scoopzz_pos_auth',
}

// ------------------------------------------------------------------
// Password check
// ------------------------------------------------------------------

export function checkPassword(input: string, role: AdminRole): boolean {
  const clean = input.trim()
  if (role === 'admin') return clean === ADMIN_PASSWORD
  if (role === 'pos')   return clean === POS_PASSWORD
  return false
}

// ------------------------------------------------------------------
// Auth state management
// ------------------------------------------------------------------

export function setAuth(role: AdminRole): void {
  if (typeof window === 'undefined') return
  sessionStorage.setItem(STORAGE_KEYS[role], 'true')
}

export function isAuthenticated(role: AdminRole): boolean {
  if (typeof window === 'undefined') return false
  return sessionStorage.getItem(STORAGE_KEYS[role]) === 'true'
}

export function clearAuth(role: AdminRole): void {
  if (typeof window === 'undefined') return
  sessionStorage.removeItem(STORAGE_KEYS[role])
}

export function clearAllAuth(): void {
  clearAuth('admin')
  clearAuth('pos')
}
