// ============================================================
// SCOOPZZ! — Custom Order Types
// ============================================================

import type { CustomOrderType } from '@/types/product'

export const CUSTOM_ORDER_TYPES: CustomOrderType[] = [
  {
    id: 'ice-cream-cake',
    name: 'Ice Cream Cake',
    description:
      'Kue es krim custom buat ulang tahun, anniversary, atau momen apa pun. Pilih rasa, lapisan, dan dekorasinya — urusan seru-nya kita yang pegang.',
    startingPrice: 200000,
    leadTimeDays: 2,
    sizes: ['Kecil (6")', 'Sedang (8")', 'Besar (10")'],
  },
  {
    id: 'scoop-box',
    name: 'Scoop Box',
    description:
      'Pas buat kumpul-kumpul, hampers, atau hadiah. Scoop siap pakai dalam box berinsulasi, tinggal ambil atau diantar.',
    startingPrice: 180000,
    leadTimeDays: 1,
    options: ['6 Scoop', '12 Scoop'],
  },
  {
    id: 'catering-booth',
    name: 'Catering / Booth',
    description:
      'Live scooping station buat wedding, acara korporat, ulang tahun, atau bazar. Kita yang bawa es krimnya, kamu yang bawa keramaiannya.',
    startingPrice: 1500000,
    leadTimeDays: 7,
    eventTypes: ['Pernikahan', 'Acara Korporat', 'Ulang Tahun', 'Bazar / Pasar'],
  },
]

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

export const getCustomOrderTypeById = (id: string): CustomOrderType | undefined =>
  CUSTOM_ORDER_TYPES.find((t) => t.id === id)
