'use client'

import { useState, useMemo, useCallback } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { 
  MapPin, 
  Navigation, 
  Phone, 
  Search, 
  X, 
  AlertCircle,
  ChevronUp,
  Building2,
  Pill
} from 'lucide-react'
import { Navbar } from '@/components/layout/navbar'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { LazyImage } from '@/components/loaders/lazy-image'
import { useAppStore } from '@/lib/store'
import { useGeolocation } from '@/hooks/use-geolocation'
import { useIsMobile } from '@/hooks/use-mobile'
import { mockPharmacies, mockHospitals } from '@/lib/mock-data'
import type { Pharmacy, Hospital } from '@/types'

export default function ExplorePage() {
  const isMobile = useIsMobile()
  const { exploreTab, setExploreTab, selectedPlaceId, setSelectedPlaceId } = useAppStore()
  const { loading: locationLoading, error: locationError, position, requestLocation } = useGeolocation()
  
  const [searchFilter, setSearchFilter] = useState('')
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false)

  // Filter places by search
  const filteredPharmacies = useMemo(() => {
    if (!searchFilter.trim()) return mockPharmacies
    return mockPharmacies.filter((p) =>
      p.name.toLowerCase().includes(searchFilter.toLowerCase())
    )
  }, [searchFilter])

  const filteredHospitals = useMemo(() => {
    if (!searchFilter.trim()) return mockHospitals
    return mockHospitals.filter((h) =>
      h.name.toLowerCase().includes(searchFilter.toLowerCase())
    )
  }, [searchFilter])

  const currentPlaces = exploreTab === 'pharmacies' ? filteredPharmacies : filteredHospitals

  const handleGetDirections = useCallback((lat: number, lng: number) => {
    window.open(
      `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`,
      '_blank'
    )
  }, [])

  const handleSelectPlace = useCallback((id: string) => {
    setSelectedPlaceId(id)
    if (isMobile) {
      setMobileSheetOpen(false)
    }
  }, [setSelectedPlaceId, isMobile])

  // Map placeholder component
  const MapPlaceholder = () => (
    <div className="flex h-full flex-col items-center justify-center bg-gray-100">
      {/* User location pulsing dot */}
      {position && (
        <div className="relative mb-8">
          <div className="absolute inset-0 animate-pulse-ring rounded-full bg-blue-500/30" />
          <div className="relative h-4 w-4 rounded-full bg-blue-500 shadow-lg" />
        </div>
      )}
      
      <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
        <MapPin className="mx-auto h-16 w-16 text-[var(--color-med-primary)]" />
        <h3 className="mt-4 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
          Map Placeholder
        </h3>
        <p className="mt-2 max-w-xs text-sm text-[var(--color-text-secondary)]">
          Google Maps integration requires an API key. Add your key to enable the interactive map.
        </p>
        {position && (
          <p className="mt-4 rounded-lg bg-[var(--color-med-primary-50)] px-4 py-2 text-sm text-[var(--color-med-primary)]">
            Your location: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
          </p>
        )}
      </div>

      {/* Mock markers */}
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        {(exploreTab === 'pharmacies' ? mockPharmacies.slice(0, 3) : mockHospitals.slice(0, 3)).map((place) => (
          <button
            key={place.id}
            onClick={() => handleSelectPlace(place.id)}
            className={`flex items-center gap-2 rounded-full px-4 py-2 shadow-md transition-all hover:scale-105 ${
              selectedPlaceId === place.id
                ? 'bg-[var(--color-med-primary)] text-white'
                : exploreTab === 'pharmacies'
                ? 'bg-[var(--color-med-primary-50)] text-[var(--color-med-primary)]'
                : 'bg-red-50 text-red-600'
            }`}
          >
            {exploreTab === 'pharmacies' ? (
              <Pill className="h-4 w-4" />
            ) : (
              <Building2 className="h-4 w-4" />
            )}
            <span className="text-sm font-medium">{place.name.split(' ')[0]}</span>
          </button>
        ))}
      </div>
    </div>
  )

  // Place list item component
  const PlaceListItem = ({ place, type }: { place: Pharmacy | Hospital; type: 'pharmacy' | 'hospital' }) => {
    const isSelected = selectedPlaceId === place.id
    const isPharmacy = type === 'pharmacy'
    const pharmacy = place as Pharmacy

    return (
      <motion.div
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        className={`cursor-pointer rounded-xl border p-4 transition-all ${
          isSelected
            ? 'border-[var(--color-med-primary)] bg-[var(--color-med-primary-50)]'
            : 'border-[var(--color-border)] bg-white hover:border-[var(--color-med-primary)]/30'
        }`}
        onClick={() => handleSelectPlace(place.id)}
      >
        <div className="flex items-start gap-3">
          {isPharmacy ? (
            <LazyImage
              src={(place as Pharmacy).logoUrl || ''}
              alt={place.name}
              fallbackInitial={place.name.charAt(0)}
              width={48}
              height={48}
              className="rounded-lg"
            />
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100">
              <Building2 className="h-6 w-6 text-red-600" />
            </div>
          )}

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h3 className="font-semibold text-[var(--color-text-primary)]">
                {place.name}
              </h3>
              {isPharmacy && pharmacy.isVerified && (
                <span className="rounded-full bg-[var(--color-med-verified)]/10 px-1.5 py-0.5 text-[10px] font-medium text-[var(--color-med-verified)]">
                  Verified
                </span>
              )}
            </div>

            <p className="mt-0.5 flex items-center gap-1 text-sm text-[var(--color-text-secondary)]">
              <MapPin className="h-3 w-3" />
              {place.distance?.toFixed(1)} km away
            </p>

            <div className="mt-2 flex items-center gap-2">
              {place.isOpen ? (
                <span className="flex items-center gap-1 text-xs text-[var(--color-med-success)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-med-success)]" />
                  Open
                </span>
              ) : (
                <span className="flex items-center gap-1 text-xs text-[var(--color-med-danger)]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--color-med-danger)]" />
                  Closed
                </span>
              )}
            </div>
          </div>
        </div>

        <div className="mt-3 flex gap-2">
          <Button
            size="sm"
            variant="outline"
            className="flex-1 gap-1 text-xs"
            onClick={(e) => {
              e.stopPropagation()
              handleGetDirections(place.lat, place.lng)
            }}
          >
            <Navigation className="h-3 w-3" />
            Directions
          </Button>
          {isPharmacy && (
            <Button
              size="sm"
              variant="outline"
              className="gap-1 text-xs"
              onClick={(e) => {
                e.stopPropagation()
                window.location.href = `tel:${place.phone}`
              }}
            >
              <Phone className="h-3 w-3" />
            </Button>
          )}
          {isPharmacy && (
            <Button
              size="sm"
              className="flex-1 gap-1 bg-[var(--color-med-primary)] text-xs text-white hover:bg-[var(--color-med-primary-light)]"
              asChild
              onClick={(e) => e.stopPropagation()}
            >
              <Link href={`/pharmacy/${place.id}`}>View</Link>
            </Button>
          )}
        </div>
      </motion.div>
    )
  }

  return (
    <main className="flex h-screen flex-col bg-[var(--color-bg)]">
      <Navbar />

      {/* Location error banner */}
      <AnimatePresence>
        {locationError && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-b border-[var(--color-med-warning)]/30 bg-[var(--color-med-accent-light)] px-4 py-3"
          >
            <div className="mx-auto flex max-w-7xl items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-5 w-5 text-[var(--color-med-warning)]" />
                <span className="text-sm text-[var(--color-text-primary)]">
                  {locationError}. Enable location for better results.
                </span>
              </div>
              <Button
                size="sm"
                variant="ghost"
                onClick={requestLocation}
                className="text-[var(--color-med-primary)]"
              >
                Try Again
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div className="flex flex-1 overflow-hidden pt-[60px]">
        {/* Desktop sidebar */}
        <div className="hidden w-[380px] shrink-0 flex-col border-r border-[var(--color-border)] bg-white lg:flex">
          {/* Tab toggles */}
          <div className="border-b border-[var(--color-border)] p-4">
            <div className="flex rounded-lg bg-gray-100 p-1">
              <button
                onClick={() => setExploreTab('pharmacies')}
                className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                  exploreTab === 'pharmacies'
                    ? 'bg-white text-[var(--color-med-primary)] shadow-sm'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                Pharmacies
              </button>
              <button
                onClick={() => setExploreTab('hospitals')}
                className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                  exploreTab === 'hospitals'
                    ? 'bg-white text-[var(--color-med-primary)] shadow-sm'
                    : 'text-[var(--color-text-secondary)] hover:text-[var(--color-text-primary)]'
                }`}
              >
                Hospitals
              </button>
            </div>
          </div>

          {/* Search */}
          <div className="border-b border-[var(--color-border)] p-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
              <Input
                type="text"
                placeholder={`Search ${exploreTab}...`}
                value={searchFilter}
                onChange={(e) => setSearchFilter(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>

          {/* List */}
          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {currentPlaces.map((place) => (
              <PlaceListItem
                key={place.id}
                place={place as Pharmacy | Hospital}
                type={exploreTab === 'pharmacies' ? 'pharmacy' : 'hospital'}
              />
            ))}

            {currentPlaces.length === 0 && (
              <div className="py-12 text-center">
                <MapPin className="mx-auto h-12 w-12 text-[var(--color-text-secondary)]" />
                <p className="mt-4 text-[var(--color-text-secondary)]">
                  No {exploreTab} found matching your search.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Map area */}
        <div className="relative flex-1">
          <MapPlaceholder />

          {/* Mobile bottom sheet toggle */}
          <button
            onClick={() => setMobileSheetOpen(true)}
            className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full bg-white px-6 py-3 shadow-lg lg:hidden"
          >
            <ChevronUp className="h-5 w-5" />
            <span className="font-medium">
              View {exploreTab === 'pharmacies' ? 'Pharmacies' : 'Hospitals'} (
              {currentPlaces.length})
            </span>
          </button>
        </div>
      </div>

      {/* Mobile bottom sheet */}
      <AnimatePresence>
        {mobileSheetOpen && isMobile && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileSheetOpen(false)}
              className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              drag="y"
              dragConstraints={{ top: 0, bottom: 0 }}
              dragElastic={0.2}
              onDragEnd={(_, info) => {
                if (info.offset.y > 100) {
                  setMobileSheetOpen(false)
                }
              }}
              className="fixed inset-x-0 bottom-0 z-50 max-h-[80vh] rounded-t-2xl bg-white lg:hidden"
            >
              {/* Drag handle */}
              <div className="flex justify-center py-3">
                <div className="h-1 w-12 rounded-full bg-gray-300" />
              </div>

              {/* Sheet content */}
              <div className="flex flex-col px-4 pb-safe">
                {/* Close button */}
                <button
                  onClick={() => setMobileSheetOpen(false)}
                  className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100"
                >
                  <X className="h-4 w-4" />
                </button>

                {/* Tab toggles */}
                <div className="mb-4 flex rounded-lg bg-gray-100 p-1">
                  <button
                    onClick={() => setExploreTab('pharmacies')}
                    className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                      exploreTab === 'pharmacies'
                        ? 'bg-white text-[var(--color-med-primary)] shadow-sm'
                        : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    Pharmacies
                  </button>
                  <button
                    onClick={() => setExploreTab('hospitals')}
                    className={`flex-1 rounded-md py-2 text-sm font-medium transition-all ${
                      exploreTab === 'hospitals'
                        ? 'bg-white text-[var(--color-med-primary)] shadow-sm'
                        : 'text-[var(--color-text-secondary)]'
                    }`}
                  >
                    Hospitals
                  </button>
                </div>

                {/* Search */}
                <div className="relative mb-4">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-secondary)]" />
                  <Input
                    type="text"
                    placeholder={`Search ${exploreTab}...`}
                    value={searchFilter}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="pl-10"
                  />
                </div>

                {/* List */}
                <div className="max-h-[50vh] space-y-3 overflow-y-auto pb-4">
                  {currentPlaces.map((place) => (
                    <PlaceListItem
                      key={place.id}
                      place={place as Pharmacy | Hospital}
                      type={exploreTab === 'pharmacies' ? 'pharmacy' : 'hospital'}
                    />
                  ))}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </main>
  )
}
