'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Loader2 } from 'lucide-react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { LazyImage } from '@/components/loaders/lazy-image'
import { useAppStore } from '@/lib/store'
import { useIsMobile } from '@/hooks/use-mobile'

const reserveSchema = z.object({
  fullName: z.string().min(2, 'Name must be at least 2 characters'),
  phone: z
    .string()
    .regex(
      /^(\+233|0)[0-9]{9}$/,
      'Enter a valid Ghana phone number (0XXXXXXXXX or +233XXXXXXXXX)'
    ),
  note: z.string().max(200, 'Note cannot exceed 200 characters').optional(),
})

type ReserveFormData = z.infer<typeof reserveSchema>

export function ReserveModal() {
  const isMobile = useIsMobile()
  const { 
    reserveModalOpen, 
    reserveModalPharmacy, 
    reserveModalDrug, 
    closeReserveModal,
    isLoggedIn,
    user 
  } = useAppStore()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ReserveFormData>({
    resolver: zodResolver(reserveSchema),
    defaultValues: {
      fullName: '',
      phone: '',
      note: '',
    },
  })

  // Auto-fill form when user is logged in
  useEffect(() => {
    if (isLoggedIn && user && reserveModalOpen) {
      setValue('fullName', `${user.firstName} ${user.lastName}`)
      setValue('phone', user.phone)
    }
  }, [isLoggedIn, user, reserveModalOpen, setValue])

  const noteValue = watch('note') || ''

  const onSubmit = async (data: ReserveFormData) => {
    setIsSubmitting(true)
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    console.log('Reserve request:', {
      pharmacy: reserveModalPharmacy?.name,
      drug: reserveModalDrug?.genericName,
      ...data,
    })
    
    setIsSubmitting(false)
    setIsSuccess(true)
    
    // Auto close after showing success
    setTimeout(() => {
      handleClose()
    }, 2000)
  }

  const handleClose = () => {
    closeReserveModal()
    setIsSuccess(false)
    reset()
  }

  if (!reserveModalOpen || !reserveModalPharmacy || !reserveModalDrug) {
    return null
  }

  const content = (
    <div className="relative max-h-[90vh] overflow-y-auto p-6">
      {/* Close button */}
      <button
        onClick={handleClose}
        className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 transition-colors hover:bg-gray-200"
        aria-label="Close modal"
      >
        <X className="h-4 w-4" />
      </button>

      <AnimatePresence mode="wait">
        {isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="flex flex-col items-center justify-center py-12 text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 15 }}
            >
              <svg
                width="80"
                height="80"
                viewBox="0 0 80 80"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="var(--color-med-success)"
                  strokeWidth="4"
                  fill="var(--color-med-success)"
                  fillOpacity="0.1"
                />
                <motion.path
                  d="M25 42L35 52L55 28"
                  stroke="var(--color-med-success)"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                />
              </svg>
            </motion.div>
            <h3 className="mt-6 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
              Request Sent!
            </h3>
            <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
              {reserveModalPharmacy.name} will contact you shortly via SMS.
            </p>
          </motion.div>
        ) : (
          <motion.div
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Header */}
            <div className="flex items-center gap-4 border-b border-[var(--color-border)] pb-4">
              <LazyImage
                src={reserveModalPharmacy.logoUrl || ''}
                alt={reserveModalPharmacy.name}
                fallbackInitial={reserveModalPharmacy.name.charAt(0)}
                width={48}
                height={48}
                className="rounded-lg"
              />
              <div>
                <h2 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
                  Reserve at {reserveModalPharmacy.name}
                </h2>
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {reserveModalDrug.genericName}
                </p>
              </div>
            </div>

            {/* Logged in notice */}
            {isLoggedIn && user && (
              <div className="mt-4 rounded-lg bg-[var(--color-med-primary-50)] px-4 py-3">
                <p className="text-sm text-[var(--color-med-primary)]">
                  Reserving as <span className="font-medium">{user.firstName} {user.lastName}</span>
                </p>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="mt-6 space-y-4">
              <div>
                <label
                  htmlFor="fullName"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  Full Name
                </label>
                <Input
                  id="fullName"
                  {...register('fullName')}
                  placeholder="Enter your full name"
                  readOnly={isLoggedIn && !!user}
                  className={`${errors.fullName ? 'border-[var(--color-med-danger)]' : ''} ${isLoggedIn && user ? 'bg-gray-50' : ''}`}
                />
                {errors.fullName && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-[var(--color-med-danger)]"
                  >
                    {errors.fullName.message}
                  </motion.p>
                )}
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  Phone Number
                </label>
                <Input
                  id="phone"
                  {...register('phone')}
                  placeholder="0XXXXXXXXX or +233XXXXXXXXX"
                  readOnly={isLoggedIn && !!user}
                  className={`${errors.phone ? 'border-[var(--color-med-danger)]' : ''} ${isLoggedIn && user ? 'bg-gray-50' : ''}`}
                />
                {errors.phone && (
                  <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1 text-sm text-[var(--color-med-danger)]"
                  >
                    {errors.phone.message}
                  </motion.p>
                )}
              </div>

              <div>
                <label
                  htmlFor="note"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  Note (Optional)
                </label>
                <Textarea
                  id="note"
                  {...register('note')}
                  placeholder="Any special instructions..."
                  rows={3}
                  className={errors.note ? 'border-[var(--color-med-danger)]' : ''}
                />
                <div className="mt-1 flex justify-between text-xs text-[var(--color-text-secondary)]">
                  {errors.note ? (
                    <span className="text-[var(--color-med-danger)]">{errors.note.message}</span>
                  ) : (
                    <span />
                  )}
                  <span>{noteValue.length}/200</span>
                </div>
              </div>

              <Button
                type="submit"
                className="mt-6 w-full bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <Loader2 className="h-5 w-5 animate-spin" />
                ) : (
                  'Send Request'
                )}
              </Button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )

  return (
    <AnimatePresence>
      {reserveModalOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />

          {/* Modal/Sheet */}
          {isMobile ? (
            // Mobile: Bottom sheet
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="fixed inset-x-0 bottom-0 z-50 rounded-t-2xl bg-white"
              aria-modal="true"
              role="dialog"
            >
              <div className="mx-auto my-3 h-1 w-12 rounded-full bg-gray-300" />
              {content}
            </motion.div>
          ) : (
            // Desktop: Centered modal
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-2xl bg-white shadow-xl"
              aria-modal="true"
              role="dialog"
            >
              {content}
            </motion.div>
          )}
        </>
      )}
    </AnimatePresence>
  )
}
