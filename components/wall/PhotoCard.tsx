'use client'

// ============================================================
// SCOOPZZ! — Photo Card (Wall)
// ============================================================

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Heart, Instagram, Camera } from 'lucide-react'
import { cn } from '@/lib/utils'
import { CATEGORY_COLORS } from '@/data/flavors'
import type { CategoryId } from '@/types/product'

export interface WallPhoto {
  id: string
  username: string
  caption: string
  likes: number
  category: CategoryId
  colorIndex: number  // 0–4 for palette variation
  aspectRatio: 'square' | 'tall' | 'wide'
}

// CSS art ice cream compositions
function PhotoArt({ colorIndex, category }: { colorIndex: number; category: CategoryId }) {
  const base  = CATEGORY_COLORS[category]
  const palettes = [
    { bg: `${base}15`, scoop1: base, scoop2: '#E7C44D', cone: '#E7C44D' },
    { bg: '#191512',   scoop1: base, scoop2: '#EDE7DC', cone: '#E7C44D' },
    { bg: '#E7C44D',   scoop1: base, scoop2: '#F2612F', cone: '#191512' },
    { bg: '#B9C849',   scoop1: base, scoop2: '#EDE7DC', cone: '#F2612F' },
    { bg: '#F2612F',   scoop1: '#E7C44D', scoop2: '#EDE7DC', cone: '#E7C44D' },
  ]
  const p = palettes[colorIndex % palettes.length]

  return (
    <div
      className="w-full h-full flex items-end justify-center pb-4 relative overflow-hidden"
      style={{ backgroundColor: p.bg }}
    >
      {/* Dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: 'radial-gradient(#000 1px, transparent 1px)',
          backgroundSize: '18px 18px',
        }}
      />

      {/* Ice cream composition */}
      <div className="relative flex items-end justify-center gap-0.5 z-10">
        {/* Back scoop */}
        <div
          className="w-10 h-10 rounded-full border-2 border-white/30 -mr-2 mb-2 z-0"
          style={{ backgroundColor: p.scoop2, opacity: 0.85 }}
        />
        {/* Front scoop */}
        <div
          className="w-12 h-12 rounded-full border-2 border-white/40 z-10"
          style={{ backgroundColor: p.scoop1 }}
        />
        {/* Cone */}
        <div
          className="absolute -bottom-1 left-1/2 -translate-x-1/2 z-0"
          style={{
            width: 0,
            height: 0,
            borderLeft: '16px solid transparent',
            borderRight: '16px solid transparent',
            borderTop: `32px solid ${p.cone}`,
          }}
        />
        {/* Sprinkles */}
        <div className="absolute top-1 left-2 w-4 h-1 rounded-full rotate-45 opacity-70"
          style={{ backgroundColor: p.scoop2 }} />
        <div className="absolute top-3 right-1 w-3 h-1 rounded-full -rotate-12 opacity-70"
          style={{ backgroundColor: p.cone }} />
        <div className="absolute top-0 right-3 w-3 h-1 rounded-full rotate-30 opacity-60"
          style={{ backgroundColor: '#fff' }} />
      </div>

      {/* Username watermark */}
      <div
        className="absolute bottom-2 left-2 font-sans font-[800] text-[10px] opacity-40"
        style={{ color: p.scoop1 === '#E7C44D' ? '#191512' : '#EDE7DC' }}
      >
        <Camera size={10} />
      </div>
    </div>
  )
}

interface PhotoCardProps {
  photo: WallPhoto
  index: number
}

export default function PhotoCard({ photo, index }: PhotoCardProps) {
  const [liked, setLiked] = useState(false)
  const [likeCount, setLikeCount] = useState(photo.likes)

  function handleLike() {
    setLiked((v) => {
      const next = !v
      setLikeCount((c) => c + (next ? 1 : -1))
      return next
    })
  }

  const heightClass = {
    square: 'aspect-square',
    tall:   'aspect-[3/4]',
    wide:   'aspect-[4/3]',
  }[photo.aspectRatio]

  return (
    <motion.article
      className="card group overflow-hidden"
    >
      {/* Photo area */}
      <div className={cn('relative overflow-hidden', heightClass)}>
        <PhotoArt colorIndex={photo.colorIndex} category={photo.category} />

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-200 flex items-center justify-center">
          <a
            href="https://instagram.com/scoopzz"
            target="_blank"
            rel="noopener noreferrer"
            className="opacity-0 group-hover:opacity-100 transition-opacity duration-200"
          >
            <div className="bg-white/90 text-[#F2612F] p-2.5 rounded-full">
              <Instagram size={18} />
            </div>
          </a>
        </div>
      </div>

      {/* Card body */}
      <div className="p-3 space-y-2">
        {/* Username + like */}
        <div className="flex items-center justify-between gap-2">
          <span className="font-sans font-[800] text-xs text-[#191512]">
            @{photo.username}
          </span>
          <button
            onClick={handleLike}
            className="flex items-center gap-1 group/like"
            aria-label={liked ? 'Unlike' : 'Like'}
          >
            <motion.div
              whileTap={{ scale: 1.4 }}
              transition={{ duration: 0.15 }}
            >
              <Heart
                size={14}
                className={cn(
                  'transition-colors',
                  liked
                    ? 'fill-[#F2612F] text-[#F2612F]'
                    : 'text-[#191512]/70 group-hover/like:text-[#F2612F]'
                )}
              />
            </motion.div>
            <span className={cn(
              'font-sans font-[700] text-[11px] transition-colors',
              liked ? 'text-[#F2612F]' : 'text-[#191512]/55'
            )}>
              {likeCount}
            </span>
          </button>
        </div>

        {/* Caption */}
        <p className="font-sans text-xs text-[#191512]/80 leading-relaxed line-clamp-2">
          {photo.caption}
        </p>
      </div>
    </motion.article>
  )
}
