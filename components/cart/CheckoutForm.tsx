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
    'w-full px-3.5 py-2.5 rounded-[12px]',
    'font-sans text-sm text-[#191512]',
    'bg-white border border-[#D4C9B5]',
    'placeholder:text-[#191512]/45',
    'focus:outline-none focus:border-[#F2612F] focus:ring-1 focus:ring-[#F2612F]/20',
    'transition-colors'
  )

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      <div className="space-y-1">
        <h2 className="font-display text-[32px] sm:text-[38px] text-[#191512] leading-none">
          DATA PEMESAN
        </h2>
        <p className="font-sans text-sm text-[#191512]/70">
          Isi data kamu biar ordernya bisa kita proses.
        </p>
      </div>

      {/* Name */}
      <div className="space-y-1.5">
        <label className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80">
          Nama Lengkap<span className="text-[#F2612F] ml-0.5">*</span>
        </label>
        <input
          {...register('customerName')}
          type="text"
          placeholder="misal: Aldi Santoso"
          className={cn(inputClass, errors.customerName && 'border-[#F2612F]')}
          autoFocus
        />
        {errors.customerName && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-sans text-xs text-[#F2612F]">
            {errors.customerName.message}
          </motion.p>
        )}
      </div>

      {/* Phone */}
      <div className="space-y-1.5">
        <label className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80">
          No. WhatsApp<span className="text-[#F2612F] ml-0.5">*</span>
        </label>
        <input
          {...register('customerPhone')}
          type="tel"
          placeholder="08xx-xxxx-xxxx"
          className={cn(inputClass, errors.customerPhone && 'border-[#F2612F]')}
        />
        {errors.customerPhone && (
          <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-sans text-xs text-[#F2612F]">
            {errors.customerPhone.message}
          </motion.p>
        )}
        <p className="font-sans text-[11px] text-[#191512]/55">
          Buat konfirmasi kalau ada kendala dengan order kamu.
        </p>
      </div>

      {/* Address — only for delivery */}
      {deliveryMode === 'delivery' && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="space-y-1.5"
        >
          <label className="font-sans font-[800] text-xs uppercase tracking-widest text-[#191512]/80">
            Alamat Pengiriman<span className="text-[#F2612F] ml-0.5">*</span>
          </label>
          <textarea
            {...register('deliveryAddress')}
            rows={3}
            placeholder="Jl. Contoh No. 123, RT/RW, Kelurahan, Kecamatan, Kota..."
            className={cn(inputClass, 'resize-none', errors.deliveryAddress && 'border-[#F2612F]')}
          />
          {errors.deliveryAddress && (
            <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} className="font-sans text-xs text-[#F2612F]">
              {errors.deliveryAddress.message}
            </motion.p>
          )}
        </motion.div>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 py-3.5 rounded-[10px] font-sans font-[800] text-sm bg-[#F2612F] text-white hover:bg-[#D1541D] transition-colors"
      >
        Lanjut ke Pembayaran
        <ArrowRight size={15} />
      </button>
    </form>
  )
}
