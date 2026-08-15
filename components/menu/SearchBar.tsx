'use client'

// ============================================================
// SCOOPZZ! — Search Bar (300ms debounce)
// ============================================================

import { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface SearchBarProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  className?: string
}

export default function SearchBar({
  value,
  onChange,
  placeholder = 'Cari rasa…',
  className,
}: SearchBarProps) {
  const [localValue, setLocalValue] = useState(value)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // Sync external value changes
  useEffect(() => {
    setLocalValue(value)
  }, [value])

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const raw = e.target.value
    setLocalValue(raw)

    if (timerRef.current) clearTimeout(timerRef.current)
    timerRef.current = setTimeout(() => {
      onChange(raw)
    }, 300)
  }

  function handleClear() {
    setLocalValue('')
    onChange('')
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current)
    }
  }, [])

  return (
    <div className={cn('relative w-full max-w-xs', className)}>
      <Search
        size={15}
        className="absolute left-3 top-1/2 -translate-y-1/2 text-[#191512]/55 pointer-events-none"
      />
      <input
        type="search"
        value={localValue}
        onChange={handleChange}
        placeholder={placeholder}
        className={cn(
          'w-full h-9 pl-9 pr-8 rounded-[10px]',
          'font-sans text-sm text-[#191512]',
          'bg-white border border-[#D4C9B5]',
          'placeholder:text-[#191512]/50',
          'focus:outline-none focus:border-[#F2612F] focus:ring-1 focus:ring-[#F2612F]/30',
          'transition-colors duration-150',
          '[&::-webkit-search-cancel-button]:hidden'
        )}
        aria-label="Cari rasa es krim"
      />
      {localValue && (
        <button
          onClick={handleClear}
          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#191512]/55 hover:text-[#F2612F] transition-colors"
          aria-label="Bersihkan pencarian"
        >
          <X size={14} />
        </button>
      )}
    </div>
  )
}
