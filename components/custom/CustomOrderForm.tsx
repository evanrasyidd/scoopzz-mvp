'use client'

// ============================================================
// SCOOPZZ! — Custom Order Form
// ============================================================

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'
import type { CustomOrderType } from '@/types/product'

// ------------------------------------------------------------------
// Schema
// ------------------------------------------------------------------

const schema = z.object({
  customerName:      z.string().min(2, 'Nama minimal 2 karakter'),
  customerPhone:     z.string().min(8, 'No. WhatsApp tidak valid').regex(/^[\d+\-\s]+$/, 'Hanya boleh angka'),
  customerInstagram: z.string().optional(),
  preferredDate:     z.string().optional(),
  size:              z.string().optional(),
  notes:             z.string().min(10, 'Deskripsikan pesanan lo (min. 10 karakter)'),
})

export type CustomOrderFormData = z.infer<typeof schema>

// ------------------------------------------------------------------
// Field wrapper
// ------------------------------------------------------------------

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string
  required?: boolean
  error?: string
  children: React.ReactNode
}) {
  return (
    <div className="space-y-1.5">
      <label className="font-nunito font-[800] text-xs uppercase tracking-widest text-[#1A1A2E]/50">
        {label}
        {required && <span className="text-[#FF3EA5] ml-0.5">*</span>}
      </label>
      {children}
      {error && (
        <motion.p
          initial={{ opacity: 0, y: -4 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-nunito text-xs text-[#FF3EA5]"
        >
          {error}
        </motion.p>
      )}
    </div>
  )
}

const inputClass = cn(
  'w-full px-3.5 py-2.5 rounded-[8px]',
  'font-nunito text-sm text-[#1A1A2E]',
  'bg-white border border-[#E0E0E0]',
  'placeholder:text-[#1A1A2E]/30',
  'focus:outline-none focus:border-[#FF3EA5] focus:ring-1 focus:ring-[#FF3EA5]/20',
  'transition-colors'
)

// ------------------------------------------------------------------
// Component
// ------------------------------------------------------------------

interface CustomOrderFormProps {
  type: CustomOrderType
  onSubmit: (data: CustomOrderFormData) => void
  isLoading?: boolean
}

export default function CustomOrderForm({
  type,
  onSubmit,
  isLoading = false,
}: CustomOrderFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CustomOrderFormData>({
    resolver: zodResolver(schema),
  })

  const options = type.sizes ?? type.options ?? type.eventTypes ?? []

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5" noValidate>
      {/* Personal info */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Nama Lengkap" required error={errors.customerName?.message}>
          <input
            {...register('customerName')}
            type="text"
            placeholder="e.g. Aldi Santoso"
            className={cn(inputClass, errors.customerName && 'border-[#FF3EA5]')}
          />
        </Field>

        <Field label="No. WhatsApp" required error={errors.customerPhone?.message}>
          <input
            {...register('customerPhone')}
            type="tel"
            placeholder="08xx-xxxx-xxxx"
            className={cn(inputClass, errors.customerPhone && 'border-[#FF3EA5]')}
          />
        </Field>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Field label="Instagram" error={errors.customerInstagram?.message}>
          <input
            {...register('customerInstagram')}
            type="text"
            placeholder="@username (optional)"
            className={inputClass}
          />
        </Field>

        <Field label="Tanggal yang Diinginkan" error={errors.preferredDate?.message}>
          <input
            {...register('preferredDate')}
            type="date"
            min={new Date(Date.now() + type.leadTimeDays * 86400000)
              .toISOString()
              .split('T')[0]}
            className={cn(inputClass, 'cursor-pointer')}
          />
        </Field>
      </div>

      {/* Option selector (size / event type etc) */}
      {options.length > 0 && (
        <Field
          label={type.sizes ? 'Ukuran' : type.options ? 'Pilihan' : 'Jenis Event'}
          error={errors.size?.message}
        >
          <div className="flex flex-wrap gap-2">
            {options.map((opt) => (
              <label key={opt} className="cursor-pointer">
                <input
                  {...register('size')}
                  type="radio"
                  value={opt}
                  className="sr-only peer"
                />
                <span className={cn(
                  'inline-flex font-nunito font-[700] text-sm px-4 py-2 rounded-[99px] border-2 transition-colors cursor-pointer',
                  'border-[#E0E0E0] bg-white text-[#1A1A2E]/60',
                  'peer-checked:border-[#FF3EA5] peer-checked:bg-[#FF3EA5]/5 peer-checked:text-[#FF3EA5]',
                  'hover:border-[#FF3EA5]/40'
                )}>
                  {opt}
                </span>
              </label>
            ))}
          </div>
        </Field>
      )}

      {/* Notes */}
      <Field label="Detail Pesanan" required error={errors.notes?.message}>
        <textarea
          {...register('notes')}
          rows={4}
          placeholder={
            type.id === 'ice-cream-cake'
              ? 'Contoh: Kue ulang tahun untuk 20 org, ukuran 8", tema pink & gold, flavor Lotus Biscoff + Oreo...'
              : type.id === 'scoop-box'
              ? 'Contoh: 12 scoops campuran — 4 Mango Sticky Rice, 4 Oreo Overload, 4 Ube Coconut. Untuk hampers...'
              : 'Contoh: Wedding reception 200 pax, live scooping station, 5 flavors, area Jakarta Selatan...'
          }
          className={cn(
            inputClass,
            'resize-none',
            errors.notes && 'border-[#FF3EA5]'
          )}
        />
      </Field>

      {/* Lead time notice */}
      <div className="flex items-start gap-2.5 p-3.5 rounded-[8px] bg-[#FFF8EC] border border-[#FFE135]/50">
        <span className="text-base mt-0.5">⏰</span>
        <p className="font-nunito text-xs text-[#1A1A2E]/65 leading-relaxed">
          <strong className="font-[800]">Lead time:</strong>{' '}
          {type.leadTimeDays === 1
            ? 'Minimal 1 hari sebelumnya.'
            : `Minimal ${type.leadTimeDays} hari sebelum acara.`}{' '}
          Kita akan menghubungi kamu langsung setelah submit.
        </p>
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isLoading}
        className={cn(
          'w-full py-3.5 rounded-[5px] font-nunito font-[800] text-sm transition-colors',
          isLoading
            ? 'bg-[#F0F0F0] text-[#BBBBBB] cursor-not-allowed'
            : 'bg-[#FF3EA5] text-white hover:bg-[#e0348e]'
        )}
      >
        {isLoading ? 'Mengirim…' : 'Kirim Permintaan →'}
      </button>
    </form>
  )
}
