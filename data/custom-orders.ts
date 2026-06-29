// ============================================================
// SCOOPZZ! — Custom Order Types
// ============================================================

import type { CustomOrderType } from '@/types/product'

export const CUSTOM_ORDER_TYPES: CustomOrderType[] = [
  {
    id: 'ice-cream-cake',
    name: 'Ice Cream Cake',
    description:
      'Custom ice cream cake for birthdays, anniversaries, or any occasion. Choose your flavors, layers, and decorations — we handle the magic.',
    startingPrice: 200000,
    leadTimeDays: 2,
    sizes: ['Small (6")', 'Medium (8")', 'Large (10")'],
  },
  {
    id: 'scoop-box',
    name: 'Scoop Box',
    description:
      'Perfect for gatherings, hampers, or gifts. Pre-packed scoops in insulated boxes, pick up ready or delivered.',
    startingPrice: 180000,
    leadTimeDays: 1,
    options: ['6 Scoops', '12 Scoops'],
  },
  {
    id: 'catering-booth',
    name: 'Catering / Booth',
    description:
      'Live scooping station for weddings, corporate events, birthdays, or bazaars. We bring the ice cream, you bring the crowd.',
    startingPrice: 1500000,
    leadTimeDays: 7,
    eventTypes: ['Wedding', 'Corporate Event', 'Birthday Party', 'Bazaar / Market'],
  },
]

// ------------------------------------------------------------------
// Helpers
// ------------------------------------------------------------------

export const getCustomOrderTypeById = (id: string): CustomOrderType | undefined =>
  CUSTOM_ORDER_TYPES.find((t) => t.id === id)
