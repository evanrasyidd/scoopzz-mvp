// ============================================================
// SCOOPZZ! — POS Utilities
// ============================================================

import type { CartItem } from '@/types/cart'
import { formatPrice, formatPriceFull, formatDate, formatTime, generateOrderCode } from '@/lib/utils'

// ------------------------------------------------------------------
// Change calculator
// ------------------------------------------------------------------

export function calcChange(amountPaid: number, total: number): number {
  return Math.max(0, amountPaid - total)
}

export function isPaymentSufficient(amountPaid: number, total: number): boolean {
  return amountPaid >= total
}

/**
 * Common cash denominations for quick-pay buttons (IDR)
 */
export const CASH_DENOMINATIONS = [
  2000, 5000, 10000, 20000, 50000, 100000
] as const

/**
 * Suggest the next round-up denomination to cover total
 */
export function suggestDenomination(total: number): number {
  return CASH_DENOMINATIONS.find((d) => d >= total) ?? 100000
}

// ------------------------------------------------------------------
// Receipt builder
// ------------------------------------------------------------------

export interface ReceiptData {
  orderCode: string
  items: CartItem[]
  subtotal: number
  total: number
  paymentMethod: 'cash' | 'transfer'
  amountPaid?: number
  change?: number
  createdAt: string
}

export interface ReceiptLine {
  label: string
  value: string
  isBold?: boolean
  isDivider?: boolean
}

export function buildReceiptLines(data: ReceiptData): ReceiptLine[] {
  const lines: ReceiptLine[] = []

  // Header info
  lines.push({ label: 'Tanggal', value: formatDate(data.createdAt) })
  lines.push({ label: 'Waktu', value: formatTime(data.createdAt) })
  lines.push({ label: 'No. Order', value: data.orderCode, isBold: true })
  lines.push({ label: '', value: '', isDivider: true })

  // Items
  data.items.forEach((item) => {
    const flavorList = item.flavorNames.join(' + ')
    const toppingList =
      item.toppingNames.length > 0
        ? ` + ${item.toppingNames.join(', ')}`
        : ''
    const name = `${item.formatName} – ${flavorList}${toppingList}`

    lines.push({
      label: `${name} x${item.qty}`,
      value: formatPriceFull(item.price * item.qty),
    })
  })

  lines.push({ label: '', value: '', isDivider: true })

  // Totals
  lines.push({ label: 'Subtotal', value: formatPriceFull(data.subtotal) })
  lines.push({ label: 'TOTAL', value: formatPriceFull(data.total), isBold: true })

  // Payment
  lines.push({ label: '', value: '', isDivider: true })
  lines.push({
    label: 'Bayar',
    value: data.paymentMethod === 'cash' ? 'Tunai' : 'Transfer',
  })

  if (data.paymentMethod === 'cash') {
    lines.push({
      label: 'Diterima',
      value: formatPriceFull(data.amountPaid ?? 0),
    })
    lines.push({
      label: 'Kembalian',
      value: formatPriceFull(data.change ?? 0),
      isBold: true,
    })
  }

  return lines
}

/**
 * Print receipt — opens browser print dialog with a styled page
 */
export function printReceipt(data: ReceiptData): void {
  if (typeof window === 'undefined') return

  const lines = buildReceiptLines(data)

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Struk SCOOPZZ! ${data.orderCode}</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Courier New', monospace;
      font-size: 12px;
      width: 280px;
      padding: 16px;
      color: #000;
    }
    .header {
      text-align: center;
      margin-bottom: 12px;
    }
    .brand {
      font-size: 22px;
      font-weight: bold;
      letter-spacing: 2px;
    }
    .tagline {
      font-size: 10px;
      margin-top: 2px;
    }
    .divider {
      border-top: 1px dashed #000;
      margin: 8px 0;
    }
    .row {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      margin: 3px 0;
    }
    .row.bold { font-weight: bold; }
    .label { flex: 1; }
    .value { text-align: right; white-space: nowrap; }
    .footer {
      text-align: center;
      margin-top: 12px;
      font-size: 10px;
    }
    @media print {
      body { width: 100%; }
    }
  </style>
</head>
<body>
  <div class="header">
    <div class="brand">SCOOPZZ!</div>
    <div class="tagline">Life's too short for boring ice cream.</div>
  </div>
  ${lines
    .map((line) => {
      if (line.isDivider) return `<div class="divider"></div>`
      return `<div class="row${line.isBold ? ' bold' : ''}">
        <span class="label">${line.label}</span>
        <span class="value">${line.value}</span>
      </div>`
    })
    .join('\n')}
  <div class="footer">
    <div class="divider" style="margin-top:12px"></div>
    <p>Terima kasih sudah order!</p>
    <p>Follow @scoopzz untuk info terbaru 🍦</p>
  </div>
  <script>window.onload = () => { window.print(); window.close(); }<\/script>
</body>
</html>
  `

  const win = window.open('', '_blank', 'width=320,height=600')
  if (win) {
    win.document.write(html)
    win.document.close()
  }
}

// ------------------------------------------------------------------
// POS Order ID (different prefix from online orders)
// ------------------------------------------------------------------

export function generatePOSOrderCode(): string {
  return `POS-${Date.now().toString(36).toUpperCase().slice(-6)}`
}
