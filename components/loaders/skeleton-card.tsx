'use client'

import { memo } from 'react'

function SkeletonCardComponent() {
  return (
    <div className="rounded-xl border border-[var(--color-border)] bg-white p-5 shadow-sm">
      <div className="flex gap-4">
        {/* Logo placeholder */}
        <div className="h-14 w-14 shrink-0 animate-shimmer rounded-lg" />

        {/* Content area */}
        <div className="flex-1 space-y-3">
          {/* Title row with badges */}
          <div className="flex items-center gap-2">
            <div className="h-5 w-40 animate-shimmer rounded" />
            <div className="h-5 w-16 animate-shimmer rounded-full" />
            <div className="h-5 w-20 animate-shimmer rounded-full" />
          </div>

          {/* Address */}
          <div className="h-4 w-64 animate-shimmer rounded" />

          {/* Stock and price row */}
          <div className="flex items-center gap-3">
            <div className="h-6 w-20 animate-shimmer rounded-full" />
            <div className="h-4 w-24 animate-shimmer rounded" />
          </div>

          {/* Hours indicator */}
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 animate-shimmer rounded-full" />
            <div className="h-4 w-32 animate-shimmer rounded" />
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex shrink-0 flex-col gap-2">
          <div className="h-10 w-28 animate-shimmer rounded-lg" />
          <div className="h-10 w-10 animate-shimmer rounded-lg" />
        </div>
      </div>
    </div>
  )
}

export const SkeletonCard = memo(SkeletonCardComponent)

interface SkeletonListProps {
  count?: number
}

export function SkeletonList({ count = 4 }: SkeletonListProps) {
  return (
    <div className="space-y-4">
      {Array.from({ length: count }).map((_, i) => (
        <SkeletonCard key={i} />
      ))}
    </div>
  )
}
