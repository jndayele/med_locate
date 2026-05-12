'use client'

import { useState, useCallback, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Loader2, Pill } from 'lucide-react'
import { useAppStore } from '@/lib/store'
import { mockDrugs } from '@/lib/mock-data'
import type { Drug } from '@/types'

interface DrugSearchBarProps {
  variant?: 'hero' | 'compact'
  onSearch?: (query: string) => void
  autoFocus?: boolean
}

export function DrugSearchBar({
  variant = 'hero',
  onSearch,
  autoFocus = false,
}: DrugSearchBarProps) {
  const router = useRouter()
  const inputRef = useRef<HTMLInputElement>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  
  const { searchQuery, setSearchQuery } = useAppStore()
  const [localQuery, setLocalQuery] = useState(searchQuery)
  const [suggestions, setSuggestions] = useState<Drug[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [isFocused, setIsFocused] = useState(false)
  const [selectedIndex, setSelectedIndex] = useState(-1)

  // Debounced search
  useEffect(() => {
    if (!localQuery.trim()) {
      setSuggestions([])
      return
    }

    setIsLoading(true)
    const timeout = setTimeout(() => {
      // Mock API call - filter drugs based on query
      const filtered = mockDrugs.filter(
        (drug) =>
          drug.genericName.toLowerCase().includes(localQuery.toLowerCase()) ||
          drug.brandNames.some((brand) =>
            brand.toLowerCase().includes(localQuery.toLowerCase())
          )
      )
      setSuggestions(filtered.slice(0, 6))
      setIsLoading(false)
    }, 300)

    return () => clearTimeout(timeout)
  }, [localQuery])

  // Close suggestions on click outside
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setIsFocused(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleSearch = useCallback(
    (query: string) => {
      if (!query.trim()) return
      setSearchQuery(query)
      setIsFocused(false)
      if (onSearch) {
        onSearch(query)
      } else {
        router.push(`/search?q=${encodeURIComponent(query)}`)
      }
    },
    [router, setSearchQuery, onSearch]
  )

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.min(prev + 1, suggestions.length - 1))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setSelectedIndex((prev) => Math.max(prev - 1, -1))
      } else if (e.key === 'Enter') {
        e.preventDefault()
        if (selectedIndex >= 0 && suggestions[selectedIndex]) {
          handleSearch(suggestions[selectedIndex].genericName)
        } else {
          handleSearch(localQuery)
        }
      } else if (e.key === 'Escape') {
        setIsFocused(false)
        inputRef.current?.blur()
      }
    },
    [selectedIndex, suggestions, localQuery, handleSearch]
  )

  const isHero = variant === 'hero'
  const showSuggestions = isFocused && (suggestions.length > 0 || isLoading)

  return (
    <div ref={containerRef} className="relative w-full">
      <motion.div
        className={`relative flex items-center overflow-hidden bg-white transition-all ${
          isHero
            ? 'h-16 rounded-full border-2 shadow-lg'
            : 'h-12 rounded-xl border'
        } ${
          isFocused
            ? 'border-[var(--color-med-primary)] shadow-[0_0_0_3px_rgba(10,124,110,0.12)]'
            : 'border-[var(--color-border)]'
        }`}
        initial={false}
        animate={isFocused ? { scale: 1.01 } : { scale: 1 }}
        transition={{ duration: 0.2 }}
      >
        {/* Search icon */}
        <div className={`flex items-center justify-center ${isHero ? 'pl-6' : 'pl-4'}`}>
          <motion.div
            animate={isFocused ? { rotate: 360 } : { rotate: 0 }}
            transition={{ duration: 0.3 }}
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin text-[var(--color-med-primary)]" />
            ) : (
              <Search className="h-5 w-5 text-[var(--color-text-secondary)]" />
            )}
          </motion.div>
        </div>

        {/* Input */}
        <input
          ref={inputRef}
          type="text"
          value={localQuery}
          onChange={(e) => {
            setLocalQuery(e.target.value)
            setSelectedIndex(-1)
          }}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search for any medicine, e.g. Paracetamol..."
          autoFocus={autoFocus}
          className={`flex-1 bg-transparent outline-none ${
            isHero ? 'px-4 text-base' : 'px-3 text-sm'
          } text-[var(--color-text-primary)] placeholder:text-[var(--color-text-secondary)]`}
          aria-label="Search for medicine"
          aria-autocomplete="list"
          aria-expanded={showSuggestions}
        />

        {/* Search button */}
        <motion.button
          onClick={() => handleSearch(localQuery)}
          className={`flex items-center justify-center font-semibold text-white transition-colors ${
            isHero
              ? 'mr-2 h-12 rounded-full bg-[var(--color-med-primary)] px-6 hover:bg-[var(--color-med-primary-light)]'
              : 'mr-1.5 h-9 rounded-lg bg-[var(--color-med-primary)] px-4 text-sm hover:bg-[var(--color-med-primary-light)]'
          }`}
          whileTap={{ scale: 0.97 }}
        >
          Search
        </motion.button>
      </motion.div>

      {/* Suggestions dropdown */}
      <AnimatePresence>
        {showSuggestions && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-[var(--color-border)] bg-white shadow-lg"
            role="listbox"
            aria-live="polite"
          >
            {isLoading ? (
              <div className="flex items-center justify-center py-8">
                <Loader2 className="h-6 w-6 animate-spin text-[var(--color-med-primary)]" />
              </div>
            ) : (
              <ul className="divide-y divide-[var(--color-border)]">
                {suggestions.map((drug, index) => (
                  <motion.li
                    key={drug.id}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                  >
                    <button
                      onClick={() => handleSearch(drug.genericName)}
                      onMouseEnter={() => setSelectedIndex(index)}
                      className={`flex w-full items-center gap-3 px-4 py-3 text-left transition-colors ${
                        selectedIndex === index
                          ? 'bg-[var(--color-med-primary-50)]'
                          : 'hover:bg-gray-50'
                      }`}
                      role="option"
                      aria-selected={selectedIndex === index}
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--color-med-primary-50)]">
                        <Pill className="h-5 w-5 text-[var(--color-med-primary)]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-semibold text-[var(--color-text-primary)]">
                          {drug.genericName}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                          {drug.brandNames.join(', ')}
                        </p>
                      </div>
                      <span className="rounded-full bg-gray-100 px-2 py-1 text-xs text-[var(--color-text-secondary)]">
                        {drug.dosageForm}
                      </span>
                    </button>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
