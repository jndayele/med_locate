'use client'

import { motion } from 'framer-motion'

interface PageLoaderProps {
  message?: string
}

export function PageLoader({ message = 'Finding your medicine...' }: PageLoaderProps) {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white">
      {/* Subtle radial gradient background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 50%, rgba(10, 124, 110, 0.05) 0%, transparent 70%)',
        }}
      />

      {/* Ambulance animation container */}
      <div className="relative h-32 w-full max-w-md overflow-hidden">
        {/* Road line */}
        <svg
          className="absolute bottom-4 left-0 w-full"
          height="4"
          viewBox="0 0 400 4"
          preserveAspectRatio="none"
        >
          <motion.line
            x1="0"
            y1="2"
            x2="400"
            y2="2"
            stroke="#E2E8F0"
            strokeWidth="2"
            strokeDasharray="10 6"
            animate={{ strokeDashoffset: [-20, 0] }}
            transition={{ duration: 0.5, repeat: Infinity, ease: 'linear' }}
          />
        </svg>

        {/* Animated ambulance */}
        <motion.div
          className="absolute bottom-6"
          initial={{ x: '-100%' }}
          animate={{ x: '400%' }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: [0.4, 0, 0.2, 1],
          }}
        >
          <svg
            width="80"
            height="50"
            viewBox="0 0 80 50"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Ambulance body */}
            <rect x="10" y="15" width="55" height="25" rx="4" fill="white" stroke="#0A7C6E" strokeWidth="2" />
            
            {/* Front cabin */}
            <path
              d="M55 15 L70 15 L75 25 L75 40 L55 40 L55 15Z"
              fill="white"
              stroke="#0A7C6E"
              strokeWidth="2"
            />
            
            {/* Window */}
            <rect x="58" y="18" width="12" height="10" rx="2" fill="#E0F4F1" />
            
            {/* Red cross */}
            <rect x="27" y="22" width="16" height="4" rx="1" fill="#EF4444" />
            <rect x="33" y="16" width="4" height="16" rx="1" fill="#EF4444" />
            
            {/* Light bar */}
            <rect x="20" y="10" width="25" height="5" rx="2" fill="#E2E8F0" />
            <motion.rect
              x="22"
              y="11"
              width="8"
              height="3"
              rx="1"
              fill="#3B82F6"
              className="animate-flash"
            />
            <motion.rect
              x="35"
              y="11"
              width="8"
              height="3"
              rx="1"
              fill="#EF4444"
              className="animate-flash-delay"
            />
            
            {/* Wheels */}
            <g className="animate-spin-wheel origin-center" style={{ transformOrigin: '20px 40px' }}>
              <circle cx="20" cy="40" r="6" fill="#1A1A2E" />
              <circle cx="20" cy="40" r="3" fill="#5A5A72" />
            </g>
            <g className="animate-spin-wheel origin-center" style={{ transformOrigin: '60px 40px' }}>
              <circle cx="60" cy="40" r="6" fill="#1A1A2E" />
              <circle cx="60" cy="40" r="3" fill="#5A5A72" />
            </g>
            
            {/* Exhaust puffs */}
            <motion.circle
              cx="5"
              cy="38"
              r="3"
              fill="#E2E8F0"
              className="animate-exhaust"
            />
            <motion.circle
              cx="2"
              cy="35"
              r="2"
              fill="#E2E8F0"
              className="animate-exhaust"
              style={{ animationDelay: '0.2s' }}
            />
          </svg>
        </motion.div>
      </div>

      {/* Loading text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.4 }}
        className="mt-4 font-serif text-lg font-semibold text-[var(--color-med-secondary)]"
      >
        {message}
      </motion.p>

      {/* Progress bar */}
      <div className="mt-6 h-1 w-48 overflow-hidden rounded-full bg-[var(--color-med-primary-50)]">
        <motion.div
          className="h-full rounded-full bg-[var(--color-med-primary)]"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      </div>
    </div>
  )
}
