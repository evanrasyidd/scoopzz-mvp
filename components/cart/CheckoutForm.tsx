'use client'

// ============================================================
// SCOOPZZ! — Checkout Form (Customer Info)
// ============================================================

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { DeliveryMode } from '@/types/order'

// ------------------------------------------------------------------
// Schema — single shape; address requirement enforced via refine
// based on current deliveryMode (closed over at schema-build time).
// ------------------------------------------------------------------

function buildSchema(deliveryMode: DeliveryMode) {
  return z
    .object({
      customerName: z.string().min(2, 'Nama minimal 2 karakter'),
      customerPhone: z
        .string()
        .min(8, 'No. HP tidak valid')
        .regex(/^[\d+\-\s]+$/, 'Hanya boleh angka'),
      deliveryAddress: z.string().optional(),
    })
    .refine(
      (data) =>
        deliveryMode !== 'delivery' ||
        (data.deliveryAddress ?? '').trim().length >= 10,
      {
        message: 'Alamat lengkap minimal 10 karakter',
        path: ['deliveryAddress'],
      }
    )
}

export type CheckoutFormData = {
  customerName: string
  customerPhone: string
  deliveryAddress?: string
}

interface CheckoutFormProps {
  deliveryMode: DeliveryMode
  onSubmit: (data: CheckoutFormData) => void
}

export default function CheckoutForm({ deliveryMode, onSubmit }: CheckoutFormProps) {
  const schema = buildSchema(deliveryMode)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutFormData>({
    resolver: zodResolver(schema),
  })

  const inputClass = cn(
    'w-full px-3.5 py-2.5 rounded-[8px]',
    'font-nunito text-sm text-[#1A1A2E]',
    'bg-white border border-[#E0E0E0]',
    'placeholder:text-[#1A1A2E]/30',
    'focus:outline-none focus:border-[#FF3EA5] focus:ring-1 focus:ring-[#FF3EA5]/20',
    'transition-colors'
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-1">
        <h2 className="font-display text-[32px] sm:text-[38px] text-[#1A1A2E] leading-none">
          DATA PEMESAN
        </h2>
        <p className="font-nunito text-sm text-[#1A1A2E]/50">
          Isi data lo biar order bisa kita proses.
        </p>
      </div>

      {/* Name */}
      <div className="space-y-1.5">
        <label className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
          Nama Lengkap<span className="text-[#FF3EA5] ml-0.5">*</span>
        </label>
        <input
          {...register('customerName')}
          type="text"
          placeholder="e.g. Aldi Santoso"
          className={cn(inputClass, errors.customerName && 'border-[#FF3EA5]')}
          autoFocus
        />
        {errors.customerName && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-nunito text-xs text-[#FF3EA5]">
            {errors.customerName.message}
          </motion.p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <label className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
          No. WhatsApp<span className="text-[#FF3EA5] ml-0.5">*</span>
        </label>
        <input
          {...register('customerPhone')}
          type="tel"
          placeholder="08xx-xxxx-xxxx"
          className={cn(inputClass, errors.customerPhone && 'border-[#FF3EA5]')}
        />
        {errors.customerPhone && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-nunito text-xs text-[#FF3EA5]">
            {errors.customerPhone.message}
          </motion.p>
        )}
        <p className="font-nunito text-[11px] text-[#1A1A2E]/35">
          Buat konfirmasi kalau ada kendala dengan order lo.
        </p>
      </div>

      {/* Address — only for delivery */}
      {deliveryMode === 'delivery' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-1.5"
        >
          <label className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
            Alamat Pengiriman<span className="text-[#FF3EA5] ml-0.5">*</span>
          </label>
          <textarea
            {...register('deliveryAddress')}
            rows={3}
            placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan, Kecamatan, Kota..."
            className={cn(inputClass, 'resize-none', errors.deliveryAddress && 'border-[#FF3EA5]')}
          />
          {errors.deliveryAddress && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-nunito text-xs text-[#FF3EA5]">
              {errors.deliveryAddress.message}
            </motion.p>
          )}
        </motion.div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[5px] font-nunito font-[800] text-sm bg-[#FF3EA5] text-white hover:bg-[#e0348e] transition-colors"
      >
        Lanjut ke Pembayaran
        <ArrowRight size={15} />
      </button>
    </form>
  )
}
