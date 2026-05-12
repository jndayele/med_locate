import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { Pharmacy, Drug, User } from '@/types'

interface AppState {
  // Auth
  isLoggedIn: boolean
  user: User | null
  login: (user: User) => void
  logout: () => void

  // Search
  searchQuery: string
  setSearchQuery: (query: string) => void

  // Filters
  activeFilters: {
    radius: number
    openNow: boolean
    verifiedOnly: boolean
    sortBy: 'nearest' | 'price_low' | 'price_high'
  }
  setActiveFilters: (filters: Partial<AppState['activeFilters']>) => void
  resetFilters: () => void

  // Reserve modal
  reserveModalOpen: boolean
  reserveModalPharmacy: Pharmacy | null
  reserveModalDrug: Drug | null
  openReserveModal: (pharmacy: Pharmacy, drug: Drug) => void
  closeReserveModal: () => void

  // Geolocation
  userLocation: { lat: number; lng: number } | null
  setUserLocation: (location: { lat: number; lng: number } | null) => void
  locationDenied: boolean
  setLocationDenied: (denied: boolean) => void

  // Explore page
  exploreTab: 'pharmacies' | 'hospitals'
  setExploreTab: (tab: 'pharmacies' | 'hospitals') => void
  selectedPlaceId: string | null
  setSelectedPlaceId: (id: string | null) => void
}

const defaultFilters: AppState['activeFilters'] = {
  radius: 5,
  openNow: false,
  verifiedOnly: false,
  sortBy: 'nearest',
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      // Auth
      isLoggedIn: false,
      user: null,
      login: (user) => set({ isLoggedIn: true, user }),
      logout: () => set({ isLoggedIn: false, user: null }),

      // Search
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // Filters
      activeFilters: defaultFilters,
      setActiveFilters: (filters) =>
        set((state) => ({
          activeFilters: { ...state.activeFilters, ...filters },
        })),
      resetFilters: () => set({ activeFilters: defaultFilters }),

      // Reserve modal
      reserveModalOpen: false,
      reserveModalPharmacy: null,
      reserveModalDrug: null,
      openReserveModal: (pharmacy, drug) =>
        set({
          reserveModalOpen: true,
          reserveModalPharmacy: pharmacy,
          reserveModalDrug: drug,
        }),
      closeReserveModal: () =>
        set({
          reserveModalOpen: false,
          reserveModalPharmacy: null,
          reserveModalDrug: null,
        }),

      // Geolocation
      userLocation: null,
      setUserLocation: (location) => set({ userLocation: location }),
      locationDenied: false,
      setLocationDenied: (denied) => set({ locationDenied: denied }),

      // Explore page
      exploreTab: 'pharmacies',
      setExploreTab: (tab) => set({ exploreTab: tab }),
      selectedPlaceId: null,
      setSelectedPlaceId: (id) => set({ selectedPlaceId: id }),
    }),
    {
      name: 'medlocate-storage',
      partialize: (state) => ({ isLoggedIn: state.isLoggedIn, user: state.user }),
    }
  )
)
