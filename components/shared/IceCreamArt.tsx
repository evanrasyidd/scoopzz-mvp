'use client'

// ============================================================
// SCOOPZZ! — Ice Cream Art (variative CSS/SVG placeholder)
// ============================================================
// 4 visual compositions so product cards don't all look identical.
// Pick a variant deterministically (e.g. hash of product id) from parent.

interface IceCreamArtProps {
  color: string
  variant?: 0 | 1 | 2 | 3
  className?: string
}

// Variant 0 — Cup with double stacked scoops + drizzle
function CupDoubleScoop({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Cup */}
      <path d="M34 64 L40 100 Q40 106 46 106 L74 106 Q80 106 80 100 L86 64 Z" fill="#1A1A2E" opacity="0.08" />
      <path d="M34 64 L40 100 Q40 106 46 106 L74 106 Q80 106 80 100 L86 64" stroke="#1A1A2E" strokeOpacity="0.15" strokeWidth="1.5" fill="none" />
      {/* Bottom scoop */}
      <circle cx="60" cy="58" r="22" fill={color} opacity="0.55" />
      {/* Top scoop */}
      <circle cx="60" cy="42" r="19" fill={color} />
      {/* Drizzle */}
      <path d="M46 36 Q60 44 74 36" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.5" />
      <path d="M48 46 Q60 52 72 46" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.35" />
    </svg>
  )
}

// Variant 1 — Cone with swirl peak + sprinkles
function ConeSwirl({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Cone */}
      <path d="M42 70 L60 104 L78 70 Z" fill="#FFE135" />
      <line x1="50" y1="76" x2="64" y2="96" stroke="#E8C800" strokeWidth="1" opacity="0.5" />
      <line x1="58" y1="74" x2="70" y2="92" stroke="#E8C800" strokeWidth="1" opacity="0.5" />
      {/* Swirl scoop — single soft-serve silhouette */}
      <path
        d="M38 70 C36 52 44 38 54 32 C57 28 60 26 60 26 C60 26 63 28 66 32 C76 38 84 52 82 70 C82 73 78 75 60 75 C42 75 38 73 38 70 Z"
        fill={color}
      />
      {/* Sprinkles */}
      <rect x="48" y="38" width="5" height="2" rx="1" fill="white" opacity="0.7" transform="rotate(-25 48 38)" />
      <rect x="68" y="34" width="5" height="2" rx="1" fill="white" opacity="0.6" transform="rotate(20 68 34)" />
      <rect x="58" y="28" width="5" height="2" rx="1" fill="white" opacity="0.5" transform="rotate(-10 58 28)" />
    </svg>
  )
}

// Variant 2 — Sundae glass with cherry + whip
function SundaeGlass({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Glass */}
      <path d="M36 56 Q36 92 60 92 Q84 92 84 56 L78 40 H42 Z" fill="#1A1A2E" opacity="0.06" />
      <path d="M36 56 Q36 92 60 92 Q84 92 84 56" stroke="#1A1A2E" strokeOpacity="0.15" strokeWidth="1.5" fill="none" />
      <line x1="42" y1="40" x2="78" y2="40" stroke="#1A1A2E" strokeOpacity="0.15" strokeWidth="1.5" />
      {/* Scoop mound */}
      <ellipse cx="60" cy="42" rx="22" ry="14" fill={color} />
      <ellipse cx="60" cy="33" rx="16" ry="10" fill={color} opacity="0.7" />
      {/* Whip dollop */}
      <ellipse cx="48" cy="36" rx="6" ry="4" fill="white" opacity="0.6" />
      {/* Cherry */}
      <circle cx="60" cy="22" r="4" fill="#FF3EA5" />
      <path d="M60 18 Q64 12 68 14" stroke="#1A1A2E" strokeWidth="1.5" strokeLinecap="round" fill="none" opacity="0.4" />
    </svg>
  )
}

// Variant 3 — Single scoop with fruit chunks scattered
function ScoopFruitChunks({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 120 120" className="w-full h-full">
      {/* Cone */}
      <path d="M44 72 L60 102 L76 72 Z" fill="#FFE135" />
      <line x1="51" y1="78" x2="63" y2="96" stroke="#E8C800" strokeWidth="1" opacity="0.5" />
      {/* Scoop */}
      <circle cx="60" cy="54" r="24" fill={color} />
      {/* Fruit chunks */}
      <circle cx="48" cy="46" r="4" fill="white" opacity="0.55" />
      <circle cx="70" cy="50" r="3.5" fill="white" opacity="0.45" />
      <circle cx="60" cy="62" r="3" fill="white" opacity="0.5" />
      <circle cx="52" cy="60" r="2.5" fill="white" opacity="0.4" />
      <circle cx="68" cy="40" r="2.5" fill="white" opacity="0.4" />
    </svg>
  )
}

const VARIANTS = [CupDoubleScoop, ConeSwirl, SundaeGlass, ScoopFruitChunks]

export default function IceCreamArt({
  color,
  variant = 0,
  className,
}: IceCreamArtProps) {
  const Variant = VARIANTS[variant % VARIANTS.length]
  return (
    <div className={className}>
      <Variant color={color} />
    </div>
  )
}

/**
 * Deterministically pick a variant (0-3) from any string id,
 * so the same product always renders the same composition.
 */
export function variantFromId(id: string): 0 | 1 | 2 | 3 {
  let hash = 0
  for (let i = 0; i < id.length; i++) {
    hash = (hash * 31 + id.charCodeAt(i)) % 4
  }
  return (Math.abs(hash) % 4) as 0 | 1 | 2 | 3
}
