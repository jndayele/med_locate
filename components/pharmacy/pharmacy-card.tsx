'use client'

import { memo, useCallback } from 'react'
import { motion } from 'framer-motion'
import { Phone, MapPin, Clock, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { LazyImage } from '@/components/loaders/lazy-image'
import { useAppStore } from '@/lib/store'
import type { PharmacyWithStock, Drug } from '@/types'

interface PharmacyCardProps {
  pharmacy: PharmacyWithStock
  drug: Drug
  index?: number
}

function PharmacyCardComponent({ pharmacy, drug, index = 0 }: PharmacyCardProps) {
  const { openReserveModal } = useAppStore()

  const handleReserve = useCallback(() => {
    openReserveModal(pharmacy, drug)
  }, [pharmacy, drug, openReserveModal])

  const handleCall = useCallback(() => {
    window.location.href = `tel:${pharmacy.phone}`
  }, [pharmacy.phone])

  const getStockBadge = () => {
    switch (pharmacy.stockStatus) {
      case 'in_stock':
        return (
          <span className="inline-flex items-center rounded-full bg-[var(--color-med-success)]/10 px-2.5 py-1 text-xs font-medium text-[var(--color-med-success)]">
            In Stock
          </span>
        )
      case 'low_stock':
        return (
          <span className="inline-flex items-center rounded-full bg-[var(--color-med-warning)]/10 px-2.5 py-1 text-xs font-medium text-[var(--color-med-warning)]">
            Low Stock
          </span>
        )
      case 'out_of_stock':
        return (
          <span className="inline-flex items-center rounded-full bg-[var(--color-med-danger)]/10 px-2.5 py-1 text-xs font-medium text-[var(--color-med-danger)]">
            Out of Stock
          </span>
        )
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      whileHover={{ y: -2, boxShadow: '0 8px 24px rgba(10,124,110,0.12)' }}
      className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm transition-shadow"
    >
      <div className="flex flex-col gap-4 sm:flex-row">
        {/* Logo with verified badge */}
        <div className="relative shrink-0">
          <LazyImage
            src={pharmacy.logoUrl || ''}
            alt={pharmacy.name}
            fallbackInitial={pharmacy.name.charAt(0)}
            width={56}
            height={56}
            className="rounded-lg"
          />
          {pharmacy.isVerified && (
            <div className="absolute -bottom-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-[var(--color-med-verified)] shadow-sm">
              <BadgeCheck className="h-3 w-3 text-white" />
            </div>
          )}
        </div>

        {/* Content area */}
        <div className="flex-1 space-y-2">
          {/* Name and badges row */}
          <div className="flex flex-wrap items-center gap-2">
            <h3 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
              {pharmacy.name}
            </h3>
            {pharmacy.isVerified && (
              <span className="inline-flex items-center rounded-full bg-[var(--color-med-verified)]/10 px-2 py-0.5 text-xs font-medium text-[var(--color-med-verified)]">
                Verified
              </span>
            )}
            {pharmacy.distance && (
              <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-2 py-0.5 text-xs text-[var(--color-text-secondary)]">
                <MapPin className="h-3 w-3" />
                {pharmacy.distance.toFixed(1)} km away
              </span>
            )}
          </div>

          {/* Address */}
          <p className="text-sm text-[var(--color-text-secondary)]">
            {pharmacy.address}
          </p>

          {/* Stock status and price */}
          <div className="flex flex-wrap items-center gap-3">
            {getStockBadge()}
            {pharmacy.stockStatus !== 'out_of_stock' && (
              <span className="font-mono text-sm font-medium text-[var(--color-text-primary)]">
                {pharmacy.currency} {pharmacy.price.toFixed(2)} / {pharmacy.unit}
              </span>
            )}
          </div>

          {/* Hours indicator */}
          <div className="flex items-center gap-2 text-sm">
            {pharmacy.isOpen ? (
              <>
                <span className="h-2 w-2 rounded-full bg-[var(--color-med-success)]" />
                <span className="text-[var(--color-med-success)]">Open now</span>
                {pharmacy.closesAt && (
                  <span className="text-[var(--color-text-secondary)]">
                    · Closes at {pharmacy.closesAt}
                  </span>
                )}
              </>
            ) : (
              <>
                <span className="h-2 w-2 rounded-full bg-[var(--color-med-danger)]" />
                <span className="text-[var(--color-med-danger)]">Closed</span>
                {pharmacy.opensAt && (
                  <span className="text-[var(--color-text-secondary)]">
                    · Opens at {pharmacy.opensAt}
                  </span>
                )}
              </>
            )}
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex shrink-0 flex-row gap-2 sm:flex-col">
          <Button
            onClick={handleReserve}
            disabled={pharmacy.stockStatus === 'out_of_stock'}
            className="flex-1 bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)] disabled:bg-gray-200 disabled:text-gray-500 sm:flex-initial"
          >
            Reserve Drug
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={handleCall}
            className="shrink-0 border-[var(--color-border)]"
            aria-label={`Call ${pharmacy.name}`}
          >
            <Phone className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

export const PharmacyCard = memo(PharmacyCardComponent)
