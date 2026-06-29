'use client'

// ============================================================
// SCOOPZZ! — Format Tabs
// ============================================================

import { motion } from 'framer-motion'
import { FORMATS } from '@/data/formats'
import { cn } from '@/lib/utils'
import type { FormatId } from '@/types/product'

// Format icon renderer using simple SVG shapes
function FormatIcon({ icon }: { icon: string }) {
  const icons: Record<string, React.ReactNode> = {
    cup: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <path d="M3 3h10l-1.5 9H4.5L3 3zm1.5 2v5h7V5H4.5z" opacity="0.3" />
        <rect x="3" y="3" width="10" height="1.5" rx="0.5" />
      </svg>
    ),
    cone: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <ellipse cx="8" cy="5" rx="5" ry="3.5" />
        <path d="M3.5 5 L8 15 L12.5 5 Z" opacity="0.6" />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <path d="M8 2l1.5 3.5H13l-2.8 2 1 3.5L8 9.5 4.8 11l1-3.5L3 5.5h3.5z" />
      </svg>
    ),
    glass: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <path d="M4 2h8l-1 8H5L4 2zm0 0l-1 3h10L12 2H4z" opacity="0.4" />
        <rect x="7" y="10" width="2" height="4" rx="1" />
        <rect x="5" y="13" width="6" height="1.5" rx="0.5" />
      </svg>
    ),
    bubble: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <circle cx="8" cy="7" r="5" opacity="0.3" />
        <circle cx="8" cy="7" r="5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="6" cy="5" r="1" />
        <path d="M8 12v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    ),
    coffee: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <rect x="2" y="6" width="9" height="7" rx="1.5" opacity="0.4" />
        <rect x="2" y="6" width="9" height="7" rx="1.5" fill="none" stroke="currentColor" strokeWidth="1.2" />
        <path d="M11 8h1.5a1.5 1.5 0 010 3H11" stroke="currentColor" strokeWidth="1.2" fill="none" />
        <path d="M5 3 Q5.5 1.5 6 3" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
        <path d="M7.5 2.5 Q8 1 8.5 2.5" stroke="currentColor" strokeWidth="1" fill="none" strokeLinecap="round" />
      </svg>
    ),
    layers: (
      <svg viewBox="0 0 16 16" width={14} height={14} fill="currentColor">
        <rect x="2" y="3" width="12" height="3" rx="1" opacity="0.4" />
        <rect x="2" y="7" width="12" height="3" rx="1" opacity="0.65" />
        <rect x="2" y="11" width="12" height="3" rx="1" />
      </svg>
    ),
  }

  return <>{icons[icon] ?? null}</>
}

interface FormatTabsProps {
  selected: FormatId | 'all'
  onChange: (value: FormatId | 'all') => void
}

export default function FormatTabs({ selected, onChange }: FormatTabsProps) {
  const tabs: Array<{ id: FormatId | 'all'; label: string; icon?: string }> = [
    { id: 'all', label: 'All Formats' },
    ...FORMATS.map((f) => ({ id: f.id, label: f.name, icon: f.icon })),
  ]

  return (
    <div
      className="scroll-x flex items-center gap-1.5 pb-1"
      role="group"
      aria-label="Filter by format"
    >
      {tabs.map((tab) => {
        const isActive = selected === tab.id
        return (
          <motion.button
            key={tab.id}
            onClick={() => onChange(tab.id)}
            whileTap={{ scale: 0.95 }}
            className={cn(
              'flex-shrink-0 flex items-center gap-1.5',
              'font-nunito font-[700] text-xs px-3 py-1.5 rounded-[5px]',
              'border transition-colors duration-150 whitespace-nowrap',
              isActive
                ? 'bg-[#1A1A2E] border-[#1A1A2E] text-[#FFE135]'
                : 'bg-white border-[#E0E0E0] text-[#1A1A2E]/55 hover:border-[#1A1A2E] hover:text-[#1A1A2E]'
            )}
            aria-pressed={isActive}
          >
            {tab.icon && <FormatIcon icon={tab.icon} />}
            {tab.label}
          </motion.button>
        )
      })}
    </div>
  )
}
