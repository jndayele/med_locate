export interface User {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
}

export interface Review {
  id: string
  pharmacyId: string
  userId: string
  userName: string
  rating: number
  comment: string
  createdAt: string
}

export interface Drug {
  id: string
  genericName: string
  brandNames: string[]
  category: string
  dosageForm: string
}

export interface Pharmacy {
  id: string
  name: string
  address: string
  gpsCode: string
  phone: string
  email?: string
  logoUrl?: string
  isVerified: boolean
  lat: number
  lng: number
  distance?: number // in km
  openingHours: {
    day: string
    open: string
    close: string
  }[]
  isOpen?: boolean
  closesAt?: string
  opensAt?: string
  about?: string
}

export interface PharmacyWithStock extends Pharmacy {
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock'
  price: number
  currency: string
  unit: string
}

export interface DrugInventoryItem {
  drug: Drug
  stockStatus: 'in_stock' | 'low_stock' | 'out_of_stock'
  price: number
  currency: string
  unit: string
  lastUpdated: string
}

export interface DrugRequest {
  id: string
  drugName: string
  pharmacyName: string
  pharmacyId: string
  status: 'pending' | 'accepted' | 'declined' | 'expired'
  createdAt: string
  respondedAt?: string
  expiresAt?: string
  note?: string
}

export interface Hospital {
  id: string
  name: string
  address: string
  phone: string
  lat: number
  lng: number
  distance?: number
  isOpen?: boolean
  type: 'hospital' | 'clinic' | 'health_center'
}

export interface NearbyPlace {
  type: 'pharmacy' | 'hospital'
  data: Pharmacy | Hospital
}

export interface SearchSuggestion {
  drug: Drug
  matchType: 'generic' | 'brand'
  matchedText: string
}

export interface ReserveFormData {
  fullName: string
  phone: string
  note?: string
}

export interface ApiResponse<T> {
  data: T
  message?: string
  meta?: {
    total: number
    page: number
    limit: number
  }
}
