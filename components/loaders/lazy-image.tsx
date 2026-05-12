'use client'

import { useState, useCallback, memo } from 'react'
import { motion } from 'framer-motion'
import { useInView } from 'react-intersection-observer'

interface LazyImageProps {
  src: string
  alt: string
  fallbackInitial?: string
  className?: string
  width?: number
  height?: number
}

function LazyImageComponent({
  src,
  alt,
  fallbackInitial,
  className = '',
  width = 56,
  height = 56,
}: LazyImageProps) {
  const [isLoaded, setIsLoaded] = useState(false)
  const [hasError, setHasError] = useState(false)
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1,
    rootMargin: '100px',
  })

  const handleLoad = useCallback(() => {
    setIsLoaded(true)
  }, [])

  const handleError = useCallback(() => {
    setHasError(true)
  }, [])

  const initial = fallbackInitial || alt.charAt(0).toUpperCase()

  // Generate a consistent color based on the initial
  const getColorFromInitial = (char: string) => {
    const colors = [
      'bg-[var(--color-med-primary)]',
      'bg-[var(--color-med-accent)]',
      'bg-[var(--color-med-verified)]',
      'bg-[var(--color-med-success)]',
    ]
    const index = char.charCodeAt(0) % colors.length
    return colors[index]
  }

  return (
    <div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ width, height }}
    >
      {/* Placeholder/Loading state */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 animate-pulse rounded-lg bg-gray-200" />
      )}

      {/* Error fallback */}
      {hasError && (
        <div
          className={`flex h-full w-full items-center justify-center rounded-lg ${getColorFromInitial(initial)}`}
        >
          <span className="font-serif text-lg font-bold text-white">
            {initial}
          </span>
        </div>
      )}

      {/* Actual image */}
      {inView && !hasError && (
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          onLoad={handleLoad}
          onError={handleError}
          initial={{ opacity: 0, scale: 1.05, filter: 'blur(10px)' }}
          animate={
            isLoaded
              ? { opacity: 1, scale: 1, filter: 'blur(0px)' }
              : { opacity: 0, scale: 1.05, filter: 'blur(10px)' }
          }
          transition={{ duration: 0.4, ease: 'easeOut' }}
          className="h-full w-full rounded-lg object-cover"
        />
      )}
    </div>
  )
}

export const LazyImage = memo(LazyImageComponent)
