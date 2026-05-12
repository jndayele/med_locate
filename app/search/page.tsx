'use client'

import { useState, useEffect, useMemo, Suspense } from 'react'
import { useSearchParams } from 'next/navigation'
import { motion } from 'framer-motion'
import { Filter, SlidersHorizontal, Pill } from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { DrugSearchBar } from '@/components/search/drug-search-bar'
import { PharmacyCard } from '@/components/pharmacy/pharmacy-card'
import { ReserveModal } from '@/components/pharmacy/reserve-modal'
import { SkeletonList } from '@/components/loaders/skeleton-card'
import { Button } from '@/components/ui/button'
import { Switch } from '@/components/ui/switch'
import { useAppStore } from '@/lib/store'
import { mockPharmacies, mockDrugs } from '@/lib/mock-data'

const radiusOptions = [
  { value: 1, label: '1 km' },
  { value: 5, label: '5 km' },
  { value: 10, label: '10 km' },
  { value: 25, label: '25 km' },
]

const sortOptions = [
  { value: 'nearest', label: 'Nearest' },
  { value: 'price_low', label: 'Price: Low to High' },
  { value: 'price_high', label: 'Price: High to Low' },
]

function SearchResultsContent() {
  const searchParams = useSearchParams()
  const query = searchParams.get('q') || ''
  
  const { activeFilters, setActiveFilters } = useAppStore()
  const [isLoading, setIsLoading] = useState(true)
  const [showFilters, setShowFilters] = useState(false)

  // Get the drug from the query
  const drug = useMemo(() => {
    return mockDrugs.find(
      (d) =>
        d.genericName.toLowerCase() === query.toLowerCase() ||
        d.brandNames.some((b) => b.toLowerCase() === query.toLowerCase())
    ) || mockDrugs[0]
  }, [query])

  // Simulate loading
  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 1000)
    return () => clearTimeout(timer)
  }, [query, activeFilters])

  // Filter and sort pharmacies
  const filteredPharmacies = useMemo(() => {
    let results = [...mockPharmacies]

    // Filter by radius
    results = results.filter((p) => (p.distance || 0) <= activeFilters.radius)

    // Filter by open now
    if (activeFilters.openNow) {
      results = results.filter((p) => p.isOpen)
    }

    // Filter by verified
    if (activeFilters.verifiedOnly) {
      results = results.filter((p) => p.isVerified)
    }

    // Sort
    switch (activeFilters.sortBy) {
      case 'nearest':
        results.sort((a, b) => (a.distance || 0) - (b.distance || 0))
        break
      case 'price_low':
        results.sort((a, b) => a.price - b.price)
        break
      case 'price_high':
        results.sort((a, b) => b.price - a.price)
        break
    }

    return results
  }, [activeFilters])

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <Navbar />

      {/* Sticky search bar */}
      <div className="sticky top-[60px] z-30 border-b border-[var(--color-border)] bg-white/95 backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-4 sm:px-6">
          <DrugSearchBar variant="compact" />
        </div>
      </div>

      {/* Main content */}
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        {/* Result count */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-lg font-medium text-[var(--color-text-primary)]">
            {isLoading ? (
              'Searching...'
            ) : (
              <>
                Found{' '}
                <span className="font-bold text-[var(--color-med-primary)]">
                  {filteredPharmacies.length} pharmacies
                </span>{' '}
                with{' '}
                <span className="font-bold text-[var(--color-med-primary)]">
                  {query || drug.genericName}
                </span>{' '}
                near you
              </>
            )}
          </h1>

          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters(!showFilters)}
            className="gap-2 lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </Button>
        </div>

        {/* Filters */}
        <motion.div
          initial={false}
          animate={{ height: showFilters || typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'auto' : 0 }}
          className="mb-6 overflow-hidden lg:!h-auto"
        >
          <div className="flex flex-wrap items-center gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4">
            {/* Radius filter */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                Distance:
              </span>
              <div className="flex gap-1">
                {radiusOptions.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setActiveFilters({ radius: option.value })}
                    className={`rounded-full px-3 py-1.5 text-sm font-medium transition-all ${
                      activeFilters.radius === option.value
                        ? 'bg-[var(--color-med-primary)] text-white'
                        : 'bg-gray-100 text-[var(--color-text-secondary)] hover:bg-gray-200'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Divider */}
            <div className="hidden h-8 w-px bg-[var(--color-border)] lg:block" />

            {/* Open now toggle */}
            <label className="flex cursor-pointer items-center gap-2">
              <Switch
                checked={activeFilters.openNow}
                onCheckedChange={(checked) => setActiveFilters({ openNow: checked })}
              />
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                Open now
              </span>
            </label>

            {/* Verified toggle */}
            <label className="flex cursor-pointer items-center gap-2">
              <Switch
                checked={activeFilters.verifiedOnly}
                onCheckedChange={(checked) => setActiveFilters({ verifiedOnly: checked })}
              />
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                Verified only
              </span>
            </label>

            {/* Divider */}
            <div className="hidden h-8 w-px bg-[var(--color-border)] lg:block" />

            {/* Sort */}
            <div className="flex items-center gap-2">
              <span className="text-sm font-medium text-[var(--color-text-secondary)]">
                Sort:
              </span>
              <select
                value={activeFilters.sortBy}
                onChange={(e) => setActiveFilters({ sortBy: e.target.value as typeof activeFilters.sortBy })}
                className="rounded-lg border border-[var(--color-border)] bg-white px-3 py-1.5 text-sm font-medium text-[var(--color-text-primary)] outline-none focus:border-[var(--color-med-primary)] focus:ring-2 focus:ring-[var(--color-med-primary)]/20"
              >
                {sortOptions.map((option) => (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </motion.div>

        {/* Results list */}
        {isLoading ? (
          <SkeletonList count={4} />
        ) : filteredPharmacies.length > 0 ? (
          <div className="space-y-4">
            {filteredPharmacies.map((pharmacy, index) => (
              <PharmacyCard
                key={pharmacy.id}
                pharmacy={pharmacy}
                drug={drug}
                index={index}
              />
            ))}
          </div>
        ) : (
          /* Empty state */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white py-16 text-center"
          >
            <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-med-primary-50)]">
              <Pill className="h-12 w-12 text-[var(--color-med-primary)]" />
            </div>
            <h2 className="mt-6 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
              No pharmacies found
            </h2>
            <p className="mt-2 max-w-sm text-[var(--color-text-secondary)]">
              {"No pharmacies found for"} <strong>{query || drug.genericName}</strong>{' '}
              within {activeFilters.radius} km. Try expanding your search radius.
            </p>
            <Button
              onClick={() => setActiveFilters({ radius: 25 })}
              className="mt-6 bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
            >
              Expand to 25 km
            </Button>
          </motion.div>
        )}
      </div>

      <Footer />
      <ReserveModal />
    </main>
  )
}

export default function SearchPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[var(--color-bg)]">
        <Navbar />
        <div className="mx-auto max-w-4xl px-4 py-24 sm:px-6">
          <SkeletonList count={4} />
        </div>
        <Footer />
      </main>
    }>
      <SearchResultsContent />
    </Suspense>
  )
}
