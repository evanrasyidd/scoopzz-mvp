// ============================================================
// SCOOPZZ! — useCart Hook
// ============================================================

import { useCartStore } from '@/stores/cart.store'
import type { CartItem } from '@/types/cart'
import type { FormatId, ScoopCount } from '@/types/product'
import { FORMAT_MAP } from '@/data/formats'
import { getFlavorById } from '@/data/flavors'
import { getToppingsByIds, calcToppingTotal } from '@/data/toppings'
import { SCOOP_PRICES } from '@/types/product'
import { nanoid } from 'nanoid'

export function useCart() {
  const store = useCartStore()

  /**
   * Add a regular (non-builder) product to cart
   */
  function addRegularItem(params: {
    productId: string
    productName: string
    format: FormatId
    scoopCount: ScoopCount
    flavorIds: string[]
    toppingIds?: string[]
  }) {
    const formatData = FORMAT_MAP[params.format]
    const scoopPrice = SCOOP_PRICES[params.scoopCount]
    const formatPrice = formatData?.basePriceAdd ?? 0
    const toppingPrice = calcToppingTotal(params.toppingIds ?? [])
    const price = scoopPrice + formatPrice + toppingPrice

    const flavorNames = params.flavorIds.map(
      (id) => getFlavorById(id)?.name ?? id
    )
    const toppingNames = getToppingsByIds(params.toppingIds ?? []).map(
      (t) => t.name
    )

    const item: CartItem = {
      id: nanoid(8),
      name: flavorNames.join(' + '),
      format: params.format,
      formatName: formatData?.name ?? params.format,
      scoopCount: params.scoopCount,
      flavors: params.flavorIds,
      flavorNames,
      toppings: params.toppingIds ?? [],
      toppingNames,
      price,
      qty: 1,
      type: 'regular',
    }

    store.addItem(item)
    return item
  }

  return {
    items: store.items,
    itemCount: store.itemCount(),
    subtotal: store.subtotal(),
    addItem: store.addItem,
    addRegularItem,
    removeItem: store.removeItem,
    updateQty: store.updateQty,
    clearCart: store.clearCart,
  }
}
