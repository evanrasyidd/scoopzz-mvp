'use client'

// ============================================================
// SCOOPZZ! — Photo Grid (SCOOPZZ Wall)
// ============================================================

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Instagram, Plus } from 'lucide-react'
import PhotoCard from '@/components/wall/PhotoCard'
import type { WallPhoto } from '@/components/wall/PhotoCard'
import type { CategoryId } from '@/types/product'

// ------------------------------------------------------------------
// Mock photo data
// ------------------------------------------------------------------

const MOCK_PHOTOS: WallPhoto[] = [
  { id: 'w1',  username: 'foodhunt.id',      caption: 'Triple scoop Oreo Overload + Lotus Biscoff + Ube Coconut. This is not a drill. 🍦🔥 #scoopzz',             likes: 284, category: 'indulge-mode',  colorIndex: 0, aspectRatio: 'square' },
  { id: 'w2',  username: 'jajanmulu',         caption: 'Mango Sticky Rice float on a hot Sunday. Life is beautiful. ☀️ #scoopzz #jajanenak',                       likes: 139, category: 'fruity-fresh',  colorIndex: 1, aspectRatio: 'tall'   },
  { id: 'w3',  username: 'depok.foodie',      caption: 'Corn + Cheese is actually BUSSIN no cap 😭😭 don\'t sleep on the Weird & Wild category',                   likes: 412, category: 'weird-wild',   colorIndex: 2, aspectRatio: 'square' },
  { id: 'w4',  username: 'si_kulineran',      caption: 'Salted Egg Yolk affogato = best thing that happened to me this month fr 💛',                                likes: 97,  category: 'weird-wild',   colorIndex: 3, aspectRatio: 'wide'   },
  { id: 'w5',  username: 'makanmakan.bgt',    caption: 'Scoop box x12 untuk arisan 😍 semua habis dalam 10 menit bestie #scoopzz #custom',                         likes: 567, category: 'classic-hits', colorIndex: 4, aspectRatio: 'square' },
  { id: 'w6',  username: 'ngemildepok',       caption: 'Pandan Toasty + matcha drizzle = literally a hug in a cone 🫶',                                            likes: 203, category: 'weird-wild',   colorIndex: 0, aspectRatio: 'tall'   },
  { id: 'w7',  username: 'hunter.kuliner',    caption: 'Strawberry Gang milkshake is SO GOOD. Thick, creamy, real strawberry. No cap #scoopzz',                    likes: 178, category: 'classic-hits', colorIndex: 1, aspectRatio: 'square' },
  { id: 'w8',  username: 'selebgrameat',      caption: 'Custom ice cream cake for my bestie\'s 23rd bday 🎂 SCOOPZZ came through hard. Oreo + Lotus Biscoff cake!', likes: 891, category: 'indulge-mode',  colorIndex: 2, aspectRatio: 'wide'   },
  { id: 'w9',  username: 'jajanbgs',          caption: 'Passion Fruit Rush float = summer in a glass ☀️🫧 #scoopzz #fruity',                                        likes: 145, category: 'fruity-fresh',  colorIndex: 3, aspectRatio: 'square' },
  { id: 'w10', username: 'culinaryexplorer',  caption: 'Rating all 15 flavors so you don\'t have to. Spoiler: Salted Egg Yolk is unironically top 3. Thread 🧵',    likes: 732, category: 'weird-wild',   colorIndex: 4, aspectRatio: 'tall'   },
  { id: 'w11', username: 'eaterjakarta',      caption: 'Lychee Rose is so delicate and floral. Perfect for people who think they don\'t like ice cream 🌸',          likes: 221, category: 'fruity-fresh',  colorIndex: 0, aspectRatio: 'square' },
  { id: 'w12', username: 'snackattackid',     caption: 'Ice cream sandwich with Ube Coconut + pandan wafer = PURPLE EXCELLENCE 💜 10/10 no notes',                  likes: 388, category: 'weird-wild',   colorIndex: 1, aspectRatio: 'wide'   },
]

const LOAD_MORE_BATCH = 6

export default function PhotoGrid() {
  const [visible, setVisible] = useState(LOAD_MORE_BATCH)
  const shown = MOCK_PHOTOS.slice(0, visible)
  const hasMore = visible < MOCK_PHOTOS.length

  return (
    <div className="space-y-8">
      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {shown.map((photo, i) => (
          <PhotoCard key={photo.id} photo={photo} index={i} />
        ))}
      </div>

      {/* Load more */}
      {hasMore ? (
        <div className="flex justify-center">
          <motion.button
            onClick={() => setVisible((v) => v + LOAD_MORE_BATCH)}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 font-nunito font-[800] text-sm px-6 py-3 rounded-[5px] border-2 border-[#1A1A2E] text-[#1A1A2E] hover:bg-[#1A1A2E] hover:text-white transition-colors"
          >
            <Plus size={15} />
            Load More
          </motion.button>
        </div>
      ) : (
        /* End of wall CTA */
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col items-center gap-3 text-center py-6"
        >
          <p className="font-nunito text-sm text-[#1A1A2E]/45">
            You've seen it all! Tag us to be featured 👆
          </p>
          <a
            href="https://instagram.com/scoopzz"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 font-nunito font-[800] text-sm px-5 py-2.5 rounded-[5px] bg-[#FF3EA5] text-white hover:bg-[#e0348e] transition-colors"
          >
            <Instagram size={15} />
            Follow @scoopzz
          </a>
        </motion.div>
      )}
    </div>
  )
}
