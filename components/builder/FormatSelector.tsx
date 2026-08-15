'use client'

// ============================================================
// SCOOPZZ! — Format Selector (Step 1)
// ============================================================

import { motion } from 'framer-motion'
import { FORMATS } from '@/data/formats'
import { formatPrice } from '@/lib/utils'
import { cn } from '@/lib/utils'
import { SCOOP_PRICES } from '@/types/product'
import type { FormatId } from '@/types/product'

// SVG icon per format
function FormatIllustration({ icon, isSelected }: { icon: string; isSelected: boolean }) {
  const color = isSelected ? '#F2612F' : '#191512'
  const illustrations: Record<string, React.ReactNode> = {
    cup: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        <path d="M16 20 Q16 52 32 52 Q48 52 48 20 Z" fill={color} opacity="0.15" />
        <path d="M16 20 Q16 52 32 52 Q48 52 48 20" stroke={color} strokeWidth="2.5" fill="none" strokeLinecap="round" />
        <rect x="14" y="16" width="36" height="6" rx="3" fill={color} opacity="0.8" />
        <ellipse cx="32" cy="19" rx="12" ry="6" fill={isSelected ? '#E7C44D' : '#D4C9B5'} />
        <ellipse cx="32" cy="17" rx="10" ry="5" fill={isSelected ? '#E8557E' : '#C9BCA4'} opacity="0.7" />
      </svg>
    ),
    cone: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        <path d="M20 28 L32 56 L44 28 Z" fill="#E7C44D" opacity={isSelected ? 1 : 0.5} />
        <path d="M20 28 L32 56 L44 28" stroke={isSelected ? '#E7C44D' : '#A8977E'} strokeWidth="1.5" fill="none" />
        <ellipse cx="32" cy="20" rx="12" ry="9" fill={color} opacity="0.15" />
        <ellipse cx="32" cy="20" rx="12" ry="9" stroke={color} strokeWidth="2.5" fill="none" />
        <ellipse cx="32" cy="13" rx="10" ry="7" fill={isSelected ? '#E8557E' : '#D4C9B5'} />
      </svg>
    ),
    star: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        {/* Sundae glass */}
        <path d="M20 44 Q20 56 32 56 Q44 56 44 44 L40 28 H24 Z" fill={color} opacity="0.12" stroke={color} strokeWidth="2" />
        <ellipse cx="32" cy="24" rx="14" ry="8" fill={isSelected ? '#E7C44D' : '#D4C9B5'} />
        <ellipse cx="32" cy="18" rx="11" ry="7" fill={isSelected ? '#E8557E' : '#D4C9B5'} />
        <ellipse cx="32" cy="13" rx="8" ry="5" fill={isSelected ? '#F2612F' : '#C9BCA4'} />
        {/* Cherry */}
        <circle cx="32" cy="8" r="3" fill={isSelected ? '#F2612F' : '#9E8D74'} />
        <path d="M32 8 Q36 4 38 6" stroke={isSelected ? '#191512' : '#A8977E'} strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Whip */}
        <rect x="28" y="24" width="8" height="4" rx="2" fill="white" opacity="0.8" />
      </svg>
    ),
    glass: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        {/* Milkshake glass */}
        <path d="M22 20 L24 54 H40 L42 20 Z" fill={color} opacity="0.1" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="32" cy="18" rx="11" ry="5" fill={isSelected ? '#F2612F' : '#D4C9B5'} />
        {/* Whip mound */}
        <path d="M23 18 Q27 10 32 12 Q37 10 41 18" fill="white" opacity="0.9" />
        {/* Straw */}
        <rect x="36" y="8" width="3" height="28" rx="1.5" fill={isSelected ? '#E7C44D' : '#C9BCA4'} transform="rotate(8 37 22)" />
        {/* Bubbles */}
        <circle cx="27" cy="35" r="2" fill={color} opacity="0.2" />
        <circle cx="33" cy="40" r="1.5" fill={color} opacity="0.2" />
        <circle cx="38" cy="32" r="2.5" fill={color} opacity="0.15" />
      </svg>
    ),
    bubble: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        {/* Float glass */}
        <path d="M20 24 L22 54 H42 L44 24 Z" fill={color} opacity="0.1" stroke={color} strokeWidth="2" strokeLinejoin="round" />
        {/* Soda bubbles */}
        <circle cx="28" cy="42" r="2" fill={color} opacity="0.25" />
        <circle cx="35" cy="36" r="1.5" fill={color} opacity="0.2" />
        <circle cx="30" cy="30" r="2.5" fill={color} opacity="0.15" />
        {/* Ice cream scoop floating */}
        <ellipse cx="32" cy="20" rx="11" ry="8" fill={isSelected ? '#F2612F' : '#D4C9B5'} />
        <ellipse cx="32" cy="16" rx="9" ry="6" fill={isSelected ? '#E8557E' : '#C9BCA4'} opacity="0.8" />
        <ellipse cx="20" cy="22" rx="4" ry="3" fill="white" opacity="0.6" />
      </svg>
    ),
    coffee: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        {/* Cup */}
        <path d="M18 28 Q18 52 32 52 Q46 52 46 28 Z" fill={isSelected ? '#191512' : '#D4C9B5'} opacity="0.9" />
        <ellipse cx="32" cy="28" rx="14" ry="5" fill={isSelected ? '#3A342C' : '#C9BCA4'} />
        {/* Espresso */}
        <ellipse cx="32" cy="28" rx="10" ry="3.5" fill={isSelected ? '#5A4636' : '#9E8D74'} />
        {/* Scoop melting */}
        <ellipse cx="32" cy="24" rx="9" ry="6" fill={isSelected ? '#E7C44D' : '#D4C9B5'} opacity="0.9" />
        {/* Steam */}
        <path d="M26 16 Q27 12 26 8" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M32 14 Q33 10 32 6" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        <path d="M38 16 Q39 12 38 8" stroke={color} strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.5" />
        {/* Handle */}
        <path d="M46 32 Q54 32 54 38 Q54 44 46 44" stroke={isSelected ? '#191512' : '#C9BCA4'} strokeWidth="2.5" fill="none" strokeLinecap="round" />
      </svg>
    ),
    layers: (
      <svg viewBox="0 0 64 64" width={48} height={48} fill="none">
        {/* Cookie bottom */}
        <rect x="14" y="44" width="36" height="10" rx="4" fill={isSelected ? '#E7C44D' : '#D4C9B5'} />
        {/* Ice cream filling */}
        <rect x="16" y="30" width="32" height="16" rx="2" fill={isSelected ? '#E8557E' : '#EDE4D2'} />
        {/* Drip */}
        <path d="M36 30 Q39 36 37 42" stroke={isSelected ? '#F2612F' : '#D4C9B5'} strokeWidth="3" strokeLinecap="round" fill="none" />
        {/* Cookie top */}
        <rect x="14" y="18" width="36" height="10" rx="4" fill={isSelected ? '#E7C44D' : '#D4C9B5'} />
        {/* Cookie dots */}
        <circle cx="24" cy="23" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
        <circle cx="32" cy="23" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
        <circle cx="40" cy="23" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
        <circle cx="24" cy="49" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
        <circle cx="32" cy="49" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
        <circle cx="40" cy="49" r="2" fill={isSelected ? '#E7C44D' : '#C9BCA4'} />
      </svg>
    ),
  }

  return <>{illustrations[icon] ?? null}</>
}

interface FormatSelectorProps {
  selected: string | null
  onSelect: (format: FormatId) => void
}

export default function FormatSelector({ selected, onSelect }: FormatSelectorProps) {
  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h2 className="font-display text-[36px] sm:text-[44px] text-[#191512] leading-none">
          PILIH FORMATNYA
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          Es krimnya mau disajikan gimana nih?
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
        {FORMATS.map((fmt) => {
          const isSelected = selected === fmt.id

          return (
            <motion.button
              key={fmt.id}
              onClick={() => onSelect(fmt.id)}
              whileTap={{ scale: 0.96 }}
              className={cn(
                'relative flex flex-col items-center gap-3 p-4 rounded-[16px] border-2 text-left transition-colors duration-150',
                isSelected
                  ? 'border-[#F2612F] bg-[#F2612F]/5'
                  : 'border-[#D4C9B5] bg-white hover:border-[#F2612F]/40 hover:bg-[#F2612F]/3'
              )}
              aria-pressed={isSelected}
            >
              {/* Illustration */}
              <div className="flex items-center justify-center h-14">
                <FormatIllustration icon={fmt.icon} isSelected={isSelected} />
              </div>

              {/* Name */}
              <div className="text-center">
                <p className={cn(
                  'font-sans font-[800] text-sm leading-tight',
                  isSelected ? 'text-[#F2612F]' : 'text-[#191512]'
                )}>
                  {fmt.name}
                </p>
                {fmt.basePriceAdd > 0 && (
                  <p className="font-sans text-[11px] text-[#191512]/60 mt-0.5">
                    +{formatPrice(fmt.basePriceAdd)}
                  </p>
                )}
                {fmt.basePriceAdd === 0 && (
                  <p className="font-sans text-[11px] text-[#B9C849] font-[700] mt-0.5">
                    Tanpa biaya tambahan
                  </p>
                )}
              </div>

              {/* Selected ring */}
              {isSelected && (
                <motion.div
                  layoutId="format-selected-ring"
                  className="absolute -inset-0.5 rounded-[16px] border-2 border-[#F2612F] pointer-events-none"
                  transition={{ duration: 0.2 }}
                />
              )}
            </motion.button>
          )
        })}
      </div>

      {selected && (
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-sans text-sm text-[#191512]/70"
        >
          Harga dasar mulai dari{' '}
          <strong className="text-[#191512]">
            {formatPrice(SCOOP_PRICES[1])}
          </strong>{' '}
          untuk 1 scoop.
        </motion.p>
      )}
    </div>
  )
}
