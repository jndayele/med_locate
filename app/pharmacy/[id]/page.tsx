'use client'

import { useState, useMemo } from 'react'
import { useParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  Phone, 
  MapPin, 
  Clock, 
  BadgeCheck, 
  Star, 
  ExternalLink,
  Pill,
  Search
} from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LazyImage } from '@/components/loaders/lazy-image'
import { ReserveModal } from '@/components/pharmacy/reserve-modal'
import { SkeletonList } from '@/components/loaders/skeleton-card'
import { useAppStore } from '@/lib/store'
import { mockPharmacies, mockInventory, mockDrugs } from '@/lib/mock-data'
import type { DrugInventoryItem } from '@/types'

const tabs = [
  { id: 'overview', label: 'Overview' },
  { id: 'drugs', label: 'Available Drugs' },
  { id: 'reviews', label: 'Reviews' },
]

export default function PharmacyDetailPage() {
  const params = useParams()
  const pharmacyId = params.id as string
  
  const [activeTab, setActiveTab] = useState('overview')
  const [drugSearch, setDrugSearch] = useState('')
  const { openReserveModal } = useAppStore()

  // Get pharmacy data
  const pharmacy = useMemo(() => {
    return mockPharmacies.find((p) => p.id === pharmacyId) || mockPharmacies[0]
  }, [pharmacyId])

  // Filter inventory by search
  const filteredInventory = useMemo(() => {
    if (!drugSearch.trim()) return mockInventory
    return mockInventory.filter(
      (item) =>
        item.drug.genericName.toLowerCase().includes(drugSearch.toLowerCase()) ||
        item.drug.brandNames.some((b) =>
          b.toLowerCase().includes(drugSearch.toLowerCase())
        )
    )
  }, [drugSearch])

  const getStockBadge = (status: DrugInventoryItem['stockStatus']) => {
    switch (status) {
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
    <main className="min-h-screen bg-[var(--color-bg)]">
      <Navbar />

      {/* Hero banner */}
      <div className="relative bg-gradient-to-br from-[var(--color-med-primary)] to-[var(--color-med-secondary)] pt-24">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 py-12 text-center sm:px-6">
          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mx-auto mb-4"
          >
            <LazyImage
              src={pharmacy.logoUrl || ''}
              alt={pharmacy.name}
              fallbackInitial={pharmacy.name.charAt(0)}
              width={80}
              height={80}
              className="mx-auto rounded-xl border-4 border-white shadow-lg"
            />
          </motion.div>

          {/* Name and badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col items-center gap-2"
          >
            <div className="flex items-center gap-2">
              <h1 className="font-serif text-3xl font-bold text-white">
                {pharmacy.name}
              </h1>
              {pharmacy.isVerified && (
                <BadgeCheck className="h-6 w-6 text-white" />
              )}
            </div>
            <p className="flex items-center gap-1 text-white/80">
              <MapPin className="h-4 w-4" />
              {pharmacy.gpsCode}
            </p>
          </motion.div>

          {/* Quick actions */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-6 flex flex-wrap items-center justify-center gap-3"
          >
            <Button
              onClick={() => window.location.href = `tel:${pharmacy.phone}`}
              className="gap-2 rounded-full bg-white text-[var(--color-med-primary)] hover:bg-white/90"
            >
              <Phone className="h-4 w-4" />
              Call Pharmacy
            </Button>
            <Button
              onClick={() =>
                window.open(
                  `https://www.google.com/maps/dir/?api=1&destination=${pharmacy.lat},${pharmacy.lng}`,
                  '_blank'
                )
              }
              variant="outline"
              className="gap-2 rounded-full border-white/30 bg-transparent text-white hover:bg-white/10"
            >
              <ExternalLink className="h-4 w-4" />
              Get Directions
            </Button>
          </motion.div>
        </div>
      </div>

      {/* Tabs */}
      <div className="sticky top-[60px] z-20 border-b border-[var(--color-border)] bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="flex gap-8">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative py-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id
                    ? 'text-[var(--color-med-primary)]'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-med-primary)]'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-[var(--color-med-primary)]"
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Tab content */}
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {activeTab === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {/* Info cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Contact */}
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
                  Contact
                </h3>
                <div className="mt-4 space-y-3">
                  <div className="flex items-center gap-3 text-sm">
                    <Phone className="h-5 w-5 text-[var(--color-med-primary)]" />
                    <a
                      href={`tel:${pharmacy.phone}`}
                      className="text-[var(--color-text-primary)] hover:text-[var(--color-med-primary)]"
                    >
                      {pharmacy.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3 text-sm">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[var(--color-med-primary)]" />
                    <span className="text-[var(--color-text-primary)]">
                      {pharmacy.address}
                    </span>
                  </div>
                </div>
              </div>

              {/* Hours */}
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
                  Opening Hours
                </h3>
                <div className="mt-4 space-y-2">
                  {pharmacy.openingHours.slice(0, 5).map((hours) => (
                    <div
                      key={hours.day}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="text-[var(--color-text-secondary)]">
                        {hours.day}
                      </span>
                      <span className="font-medium text-[var(--color-text-primary)]">
                        {hours.open === 'Closed'
                          ? 'Closed'
                          : `${hours.open} - ${hours.close}`}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Map placeholder */}
            <div className="overflow-hidden rounded-xl border border-[var(--color-border)] bg-white">
              <div className="flex h-64 items-center justify-center bg-gray-100">
                <div className="text-center">
                  <MapPin className="mx-auto h-12 w-12 text-[var(--color-med-primary)]" />
                  <p className="mt-2 text-sm text-[var(--color-text-secondary)]">
                    Map placeholder - Google Maps API key required
                  </p>
                </div>
              </div>
            </div>

            {/* About */}
            {pharmacy.about && (
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-5">
                <h3 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
                  About
                </h3>
                <p className="mt-3 leading-relaxed text-[var(--color-text-secondary)]">
                  {pharmacy.about}
                </p>
              </div>
            )}
          </motion.div>
        )}

        {activeTab === 'drugs' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Search */}
            <div className="mb-6">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[var(--color-text-secondary)]" />
                <Input
                  type="text"
                  placeholder="Search available drugs..."
                  value={drugSearch}
                  onChange={(e) => setDrugSearch(e.target.value)}
                  className="pl-12"
                />
              </div>
            </div>

            {/* Drug list */}
            <div className="space-y-3">
              {filteredInventory.map((item, index) => (
                <motion.div
                  key={item.drug.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4 transition-shadow hover:shadow-md"
                >
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--color-med-primary-50)]">
                    <Pill className="h-6 w-6 text-[var(--color-med-primary)]" />
                  </div>

                  <div className="flex-1">
                    <p className="font-semibold text-[var(--color-text-primary)]">
                      {item.drug.genericName}
                    </p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {item.drug.brandNames.join(', ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    {getStockBadge(item.stockStatus)}
                    {item.stockStatus !== 'out_of_stock' && (
                      <span className="font-mono text-sm font-medium">
                        {item.currency} {item.price.toFixed(2)}
                      </span>
                    )}
                  </div>

                  <Button
                    size="sm"
                    disabled={item.stockStatus === 'out_of_stock'}
                    onClick={() => openReserveModal(pharmacy, item.drug)}
                    className="bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)] disabled:bg-gray-200 disabled:text-gray-500"
                  >
                    Reserve
                  </Button>
                </motion.div>
              ))}

              {filteredInventory.length === 0 && (
                <div className="py-12 text-center">
                  <Pill className="mx-auto h-12 w-12 text-[var(--color-text-secondary)]" />
                  <p className="mt-4 text-[var(--color-text-secondary)]">
                    No drugs found matching your search.
                  </p>
                </div>
              )}
            </div>
          </motion.div>
        )}

        {activeTab === 'reviews' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="py-12 text-center"
          >
            <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-med-primary-50)]">
              <Star className="h-12 w-12 text-[var(--color-med-primary)]" />
            </div>
            <h3 className="mt-6 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
              Reviews Coming Soon
            </h3>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              Patient reviews will be available in a future update.
            </p>
          </motion.div>
        )}
      </div>

      <Footer />
      <ReserveModal />
    </main>
  )
}
