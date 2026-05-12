'use client'

import { useState, useEffect, useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { Search, MapPin, Phone, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Navbar } from '@/components/layout/navbar'
import { Footer } from '@/components/layout/footer'
import { DrugSearchBar } from '@/components/search/drug-search-bar'
import { popularSearches, mockPharmacies } from '@/lib/mock-data'

// Animated counter component
function AnimatedCounter({ end, suffix = '' }: { end: number; suffix?: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true })

  useEffect(() => {
    if (!isInView) return

    let startTime: number
    const duration = 2000

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp
      const progress = Math.min((timestamp - startTime) / duration, 1)
      setCount(Math.floor(progress * end))
      if (progress < 1) {
        requestAnimationFrame(animate)
      }
    }

    requestAnimationFrame(animate)
  }, [isInView, end])

  return (
    <span ref={ref}>
      {count.toLocaleString()}
      {suffix}
    </span>
  )
}

export default function HomePage() {
  const howItWorksRef = useRef(null)
  const howItWorksInView = useInView(howItWorksRef, { once: true, amount: 0.3 })

  return (
    <main className="min-h-screen bg-[var(--color-bg)]">
      <Navbar />

      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 lg:px-8">
        {/* Background decoration */}
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -right-1/4 -top-1/4 h-[600px] w-[600px] rounded-full bg-[var(--color-med-primary-50)] opacity-50 blur-3xl" />
          <div className="absolute -bottom-1/4 -left-1/4 h-[400px] w-[400px] rounded-full bg-[var(--color-med-accent-light)] opacity-30 blur-3xl" />
        </div>

        <div className="relative mx-auto flex max-w-7xl flex-col items-center gap-12 lg:flex-row lg:items-start lg:gap-16">
          {/* Left column */}
          <div className="flex-1 text-center lg:text-left">
            {/* Eyebrow badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center rounded-full bg-[var(--color-med-primary-50)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-med-primary)]">
                {"Ghana's Medicine Finder"}
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mt-6 font-serif text-4xl font-extrabold leading-tight text-[var(--color-med-secondary)] sm:text-5xl lg:text-6xl"
            >
              Find Your Medicine.{' '}
              <span className="relative inline-block">
                Right Now.
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 200 12"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <motion.path
                    d="M2 8C50 3 150 3 198 8"
                    stroke="var(--color-med-primary)"
                    strokeWidth="4"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 0.8, delay: 0.5 }}
                  />
                </svg>
              </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-[var(--color-text-secondary)] lg:max-w-xl"
            >
              Search any drug and instantly see which pharmacies near you have it in
              stock — then reserve it in seconds.
            </motion.p>

            {/* Search bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 w-full max-w-xl"
            >
              <DrugSearchBar variant="hero" />
            </motion.div>

            {/* Popular searches */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-2 lg:justify-start"
            >
              <span className="text-sm text-[var(--color-text-secondary)]">
                Popular searches:
              </span>
              {popularSearches.map((search) => (
                <Link
                  key={search}
                  href={`/search?q=${encodeURIComponent(search)}`}
                  className="rounded-full bg-white px-3 py-1.5 text-sm font-medium text-[var(--color-med-secondary)] shadow-sm transition-all hover:scale-105 hover:bg-[var(--color-med-primary-50)] hover:text-[var(--color-med-primary)]"
                >
                  {search}
                </Link>
              ))}
            </motion.div>
          </div>

          {/* Right column - Floating cards */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="relative hidden h-[400px] w-full max-w-md lg:block"
          >
            {/* Card 1 */}
            <motion.div
              initial={{ rotate: -3, y: 20 }}
              animate={{ rotate: -3, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="absolute left-0 top-0 w-72 rounded-xl border border-[var(--color-border)] bg-white p-4 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-med-primary)]">
                  <span className="text-lg font-bold text-white">H+</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-[var(--color-med-secondary)]">
                    HealthPlus Pharmacy
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    0.8 km away
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-[var(--color-med-success)]/10 px-2 py-1 text-xs font-medium text-[var(--color-med-success)]">
                  In Stock
                </span>
                <span className="font-mono text-sm">GHS 12.50</span>
              </div>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ rotate: 2, y: 40 }}
              animate={{ rotate: 2, y: 20 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="absolute left-16 top-32 w-72 rounded-xl border border-[var(--color-border)] bg-white p-4 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-med-accent)]">
                  <span className="text-lg font-bold text-white">MC</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-[var(--color-med-secondary)]">
                    MediCare Pharmacy
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    1.2 km away
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-[var(--color-med-warning)]/10 px-2 py-1 text-xs font-medium text-[var(--color-med-warning)]">
                  Low Stock
                </span>
                <span className="font-mono text-sm">GHS 11.00</span>
              </div>
            </motion.div>

            {/* Card 3 */}
            <motion.div
              initial={{ rotate: -1, y: 60 }}
              animate={{ rotate: -1, y: 40 }}
              transition={{ duration: 0.5, delay: 0.6 }}
              className="absolute left-8 top-64 w-72 rounded-xl border border-[var(--color-border)] bg-white p-4 shadow-lg"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-[var(--color-med-verified)]">
                  <span className="text-lg font-bold text-white">GL</span>
                </div>
                <div>
                  <p className="font-serif font-bold text-[var(--color-med-secondary)]">
                    GreenLife Pharmacy
                  </p>
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    4.8 km away
                  </p>
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <span className="rounded-full bg-[var(--color-med-success)]/10 px-2 py-1 text-xs font-medium text-[var(--color-med-success)]">
                  In Stock
                </span>
                <span className="font-mono text-sm">GHS 10.00</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="border-y border-[var(--color-border)] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {[
              { value: 200, suffix: '+', label: 'Pharmacies', icon: '🏥' },
              { value: 5000, suffix: '+', label: 'Drugs Listed', icon: '💊' },
              { value: 100, suffix: '%', label: 'Instant Availability', icon: '⚡' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex flex-col items-center text-center"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--color-med-primary-50)] text-2xl">
                  {stat.icon}
                </div>
                <p className="mt-4 font-serif text-4xl font-bold text-[var(--color-med-secondary)]">
                  <AnimatedCounter end={stat.value} suffix={stat.suffix} />
                </p>
                <p className="mt-1 text-[var(--color-text-secondary)]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section
        id="how-it-works"
        ref={howItWorksRef}
        className="bg-[var(--color-bg-alt)] py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={howItWorksInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-center"
          >
            <span className="inline-flex items-center rounded-full bg-[var(--color-med-primary-50)] px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-[var(--color-med-primary)]">
              Simple Process
            </span>
            <h2 className="mt-4 font-serif text-3xl font-bold text-[var(--color-med-secondary)] sm:text-4xl">
              How It Works
            </h2>
          </motion.div>

          <div className="relative mt-16">
            {/* Connector line (desktop only) */}
            <div className="absolute left-1/2 top-24 hidden h-0.5 w-1/2 -translate-x-1/2 border-t-2 border-dashed border-[var(--color-border)] lg:block" />

            <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
              {[
                {
                  step: 1,
                  icon: Search,
                  title: 'Search',
                  description:
                    'Type any drug name and get instant results with stock availability.',
                },
                {
                  step: 2,
                  icon: MapPin,
                  title: 'Find',
                  description:
                    'See nearby pharmacies with real-time stock status and prices.',
                },
                {
                  step: 3,
                  icon: Phone,
                  title: 'Reserve',
                  description:
                    'Reserve your medicine with one tap and pick it up at your convenience.',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  animate={howItWorksInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.15 }}
                  className="relative flex flex-col items-center text-center"
                >
                  {/* Step number badge */}
                  <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-[var(--color-med-primary)] font-serif text-lg font-bold text-white shadow-lg">
                    {item.step}
                  </div>

                  {/* Card */}
                  <div className="mt-6 w-full rounded-xl border border-[var(--color-border)] bg-white p-6 shadow-sm">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--color-med-primary-50)]">
                      <item.icon className="h-7 w-7 text-[var(--color-med-primary)]" />
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 leading-relaxed text-[var(--color-text-secondary)]">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[var(--color-med-primary)] to-[var(--color-med-secondary)] py-20">
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
          <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-white/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-serif text-3xl font-bold text-white sm:text-4xl"
          >
            Never Waste a Trip Again
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-4 text-lg text-white/80"
          >
            Know exactly which pharmacy has your medicine before you leave home.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Button
              size="lg"
              className="rounded-full bg-white px-8 font-semibold text-[var(--color-med-primary)] hover:bg-white/90"
              asChild
            >
              <Link href="/search">
                Search for Medicine
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="rounded-full border-white/30 bg-transparent px-8 font-semibold text-white hover:bg-white/10"
              asChild
            >
              <Link href="/explore">Explore Nearby Pharmacies</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
