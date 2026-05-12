'use client'

import { useState, useMemo, useEffect } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { 
  LayoutDashboard, 
  FileText, 
  Heart, 
  User, 
  Search, 
  MapPin,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Pill,
  LogOut,
  Home
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useIsMobile } from '@/hooks/use-mobile'
import { useAppStore } from '@/lib/store'
import { mockRequests } from '@/lib/mock-data'
import { formatDistanceToNow } from 'date-fns'
import type { DrugRequest } from '@/types'

const sidebarLinks = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'requests', label: 'My Requests', icon: FileText },
  { id: 'saved', label: 'Saved Pharmacies', icon: Heart },
  { id: 'account', label: 'Account', icon: User },
]

const statusFilters = [
  { value: 'all', label: 'All' },
  { value: 'pending', label: 'Pending' },
  { value: 'accepted', label: 'Accepted' },
  { value: 'declined', label: 'Declined' },
  { value: 'expired', label: 'Expired' },
]

function getGreeting() {
  const hour = new Date().getHours()
  if (hour < 12) return 'Good morning'
  if (hour < 17) return 'Good afternoon'
  return 'Good evening'
}

function StatusBadge({ status }: { status: DrugRequest['status'] }) {
  const styles = {
    pending: 'bg-[var(--color-med-warning)]/10 text-[var(--color-med-warning)]',
    accepted: 'bg-[var(--color-med-success)]/10 text-[var(--color-med-success)]',
    declined: 'bg-[var(--color-med-danger)]/10 text-[var(--color-med-danger)]',
    expired: 'bg-gray-100 text-gray-500',
  }

  const icons = {
    pending: Clock,
    accepted: CheckCircle,
    declined: XCircle,
    expired: AlertCircle,
  }

  const Icon = icons[status]

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-medium capitalize ${styles[status]}`}
    >
      <Icon className="h-3 w-3" />
      {status}
    </span>
  )
}

export default function DashboardPage() {
  const router = useRouter()
  const isMobile = useIsMobile()
  const [activeTab, setActiveTab] = useState('overview')
  const [statusFilter, setStatusFilter] = useState('all')
  
  const { isLoggedIn, user, logout } = useAppStore()

  // Redirect if not logged in
  useEffect(() => {
    if (!isLoggedIn) {
      router.push('/sign-in')
    }
  }, [isLoggedIn, router])

  const handleLogout = () => {
    logout()
    router.push('/')
  }

  // Calculate stats
  const stats = useMemo(() => {
    return {
      total: mockRequests.length,
      accepted: mockRequests.filter((r) => r.status === 'accepted').length,
      pending: mockRequests.filter((r) => r.status === 'pending').length,
      declined: mockRequests.filter((r) => r.status === 'declined').length,
    }
  }, [])

  // Filter requests
  const filteredRequests = useMemo(() => {
    if (statusFilter === 'all') return mockRequests
    return mockRequests.filter((r) => r.status === statusFilter)
  }, [statusFilter])

  const recentRequests = mockRequests.slice(0, 3)

  // Don't render if not logged in
  if (!isLoggedIn || !user) {
    return null
  }

  // Sidebar component
  const Sidebar = () => (
    <div className="flex min-h-screen w-60 flex-col border-r border-[var(--color-border)] bg-white">
      {/* Logo */}
      <div className="flex h-16 items-center gap-2 border-b border-[var(--color-border)] px-4">
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--color-med-primary)]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M12 2L12 22M2 12L22 12"
                stroke="white"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
            MedLocate
          </span>
        </Link>
      </div>

      {/* Nav links */}
      <nav className="flex-1 space-y-1 p-4">
        {sidebarLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => setActiveTab(link.id)}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
              activeTab === link.id
                ? 'bg-[var(--color-med-primary-50)] text-[var(--color-med-primary)]'
                : 'text-[var(--color-text-secondary)] hover:bg-gray-50 hover:text-[var(--color-text-primary)]'
            }`}
          >
            <link.icon className="h-5 w-5" />
            {link.label}
          </button>
        ))}
        
        <hr className="my-4 border-[var(--color-border)]" />
        
        <Link
          href="/"
          className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors hover:bg-gray-50 hover:text-[var(--color-text-primary)]"
        >
          <Home className="h-5 w-5" />
          Back to Home
        </Link>
      </nav>

      {/* User info & Logout */}
      <div className="border-t border-[var(--color-border)] p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-med-primary)]">
            <span className="font-semibold text-white">
              {user.firstName.charAt(0)}
              {user.lastName.charAt(0)}
            </span>
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="truncate text-sm font-medium text-[var(--color-text-primary)]">
              {user.firstName} {user.lastName}
            </p>
            <p className="truncate text-xs text-[var(--color-text-secondary)]">
              {user.email}
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={handleLogout}
          className="mt-3 w-full justify-start gap-2 text-[var(--color-med-danger)] hover:bg-red-50 hover:text-[var(--color-med-danger)]"
        >
          <LogOut className="h-4 w-4" />
          Sign Out
        </Button>
      </div>
    </div>
  )

  // Mobile bottom nav
  const MobileNav = () => (
    <div className="fixed inset-x-0 bottom-0 z-50 flex border-t border-[var(--color-border)] bg-white lg:hidden">
      {sidebarLinks.map((link) => (
        <button
          key={link.id}
          onClick={() => setActiveTab(link.id)}
          className={`flex flex-1 flex-col items-center gap-1 py-3 text-xs font-medium transition-colors ${
            activeTab === link.id
              ? 'text-[var(--color-med-primary)]'
              : 'text-[var(--color-text-secondary)]'
          }`}
        >
          <link.icon className="h-5 w-5" />
          {link.label}
        </button>
      ))}
    </div>
  )

  return (
    <div className="flex min-h-screen bg-[var(--color-bg)]">
      {/* Desktop sidebar */}
      {!isMobile && <Sidebar />}

      {/* Main content */}
      <div className="flex-1 pb-20 lg:pb-0">
        {/* Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-[var(--color-border)] bg-white px-4 lg:px-8">
          <h1 className="font-serif text-xl font-bold text-[var(--color-med-secondary)]">
            {sidebarLinks.find((l) => l.id === activeTab)?.label || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="text-sm text-[var(--color-text-secondary)] hover:text-[var(--color-med-primary)] lg:hidden"
            >
              <Home className="h-5 w-5" />
            </Link>
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--color-med-primary)] lg:hidden">
              <span className="text-xs font-semibold text-white">
                {user.firstName.charAt(0)}
              </span>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-4 lg:p-8">
          {activeTab === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              {/* Greeting */}
              <div>
                <h2 className="font-serif text-2xl font-bold text-[var(--color-med-secondary)]">
                  {getGreeting()}, {user.firstName}
                </h2>
                <p className="mt-1 text-[var(--color-text-secondary)]">
                  {"Here's what's happening with your requests."}
                </p>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {[
                  { label: 'Total Requests', value: stats.total, color: 'bg-[var(--color-med-primary-50)]' },
                  { label: 'Accepted', value: stats.accepted, color: 'bg-[var(--color-med-success)]/10' },
                  { label: 'Pending', value: stats.pending, color: 'bg-[var(--color-med-warning)]/10' },
                  { label: 'Declined', value: stats.declined, color: 'bg-[var(--color-med-danger)]/10' },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className={`rounded-xl border border-[var(--color-border)] bg-white p-5`}
                  >
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {stat.label}
                    </p>
                    <p className="mt-2 font-serif text-3xl font-bold text-[var(--color-med-secondary)]">
                      {stat.value}
                    </p>
                  </motion.div>
                ))}
              </div>

              {/* Recent requests */}
              <div>
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-serif text-lg font-bold text-[var(--color-med-secondary)]">
                    Recent Requests
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setActiveTab('requests')}
                    className="text-[var(--color-med-primary)]"
                  >
                    View All
                  </Button>
                </div>

                <div className="space-y-3">
                  {recentRequests.map((request, i) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="flex items-center gap-4 rounded-xl border border-[var(--color-border)] bg-white p-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--color-med-primary-50)]">
                        <Pill className="h-6 w-6 text-[var(--color-med-primary)]" />
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-[var(--color-text-primary)]">
                          {request.drugName}
                        </p>
                        <p className="text-sm text-[var(--color-text-secondary)]">
                          {request.pharmacyName}
                        </p>
                      </div>
                      <div className="text-right">
                        <StatusBadge status={request.status} />
                        <p className="mt-1 text-xs text-[var(--color-text-secondary)]">
                          {formatDistanceToNow(new Date(request.createdAt), {
                            addSuffix: true,
                          })}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* Quick actions */}
              <div className="flex flex-wrap gap-4">
                <Button
                  className="gap-2 bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
                  asChild
                >
                  <Link href="/search">
                    <Search className="h-4 w-4" />
                    Search for a Drug
                  </Link>
                </Button>
                <Button variant="outline" className="gap-2" asChild>
                  <Link href="/explore">
                    <MapPin className="h-4 w-4" />
                    Explore Map
                  </Link>
                </Button>
              </div>
            </motion.div>
          )}

          {activeTab === 'requests' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              {/* Filters */}
              <div className="mb-6 flex flex-wrap gap-2">
                {statusFilters.map((filter) => (
                  <button
                    key={filter.value}
                    onClick={() => setStatusFilter(filter.value)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      statusFilter === filter.value
                        ? 'bg-[var(--color-med-primary)] text-white'
                        : 'bg-white text-[var(--color-text-secondary)] hover:bg-gray-50'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>

              {/* Request list */}
              {filteredRequests.length > 0 ? (
                <div className="space-y-3">
                  {filteredRequests.map((request, i) => (
                    <motion.div
                      key={request.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.05 }}
                      className="rounded-xl border border-[var(--color-border)] bg-white p-4"
                    >
                      <div className="flex items-start gap-4">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-[var(--color-med-primary-50)]">
                          <Pill className="h-6 w-6 text-[var(--color-med-primary)]" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-start justify-between">
                            <div>
                              <p className="font-semibold text-[var(--color-text-primary)]">
                                {request.drugName}
                              </p>
                              <p className="text-sm text-[var(--color-text-secondary)]">
                                {request.pharmacyName}
                              </p>
                            </div>
                            <StatusBadge status={request.status} />
                          </div>

                          <div className="mt-3 flex items-center gap-4 text-sm text-[var(--color-text-secondary)]">
                            <span>
                              Requested{' '}
                              {formatDistanceToNow(new Date(request.createdAt), {
                                addSuffix: true,
                              })}
                            </span>
                            {request.respondedAt && (
                              <span>
                                Responded{' '}
                                {formatDistanceToNow(new Date(request.respondedAt), {
                                  addSuffix: true,
                                })}
                              </span>
                            )}
                          </div>

                          {request.status === 'accepted' && request.expiresAt && (
                            <div className="mt-3 rounded-lg bg-[var(--color-med-success)]/10 px-3 py-2 text-sm text-[var(--color-med-success)]">
                              Ready for pickup — expires{' '}
                              {formatDistanceToNow(new Date(request.expiresAt), {
                                addSuffix: true,
                              })}
                            </div>
                          )}
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white py-16 text-center">
                  <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-med-primary-50)]">
                    <FileText className="h-12 w-12 text-[var(--color-med-primary)]" />
                  </div>
                  <h3 className="mt-6 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
                    No requests yet
                  </h3>
                  <p className="mt-2 text-[var(--color-text-secondary)]">
                    Start by searching for a drug and reserving it.
                  </p>
                  <Button
                    className="mt-6 bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
                    asChild
                  >
                    <Link href="/search">Search for a Drug</Link>
                  </Button>
                </div>
              )}
            </motion.div>
          )}

          {activeTab === 'saved' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col items-center justify-center rounded-2xl border border-[var(--color-border)] bg-white py-16 text-center"
            >
              <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[var(--color-med-primary-50)]">
                <Heart className="h-12 w-12 text-[var(--color-med-primary)]" />
              </div>
              <h3 className="mt-6 font-serif text-xl font-bold text-[var(--color-med-secondary)]">
                No saved pharmacies
              </h3>
              <p className="mt-2 text-[var(--color-text-secondary)]">
                Save pharmacies to quickly access them later.
              </p>
              <Button
                className="mt-6 bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
                asChild
              >
                <Link href="/explore">Explore Pharmacies</Link>
              </Button>
            </motion.div>
          )}

          {activeTab === 'account' && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-lg"
            >
              <div className="rounded-xl border border-[var(--color-border)] bg-white p-6">
                <div className="flex items-center gap-4">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[var(--color-med-primary)]">
                    <span className="text-2xl font-bold text-white">
                      {user.firstName.charAt(0)}
                      {user.lastName.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[var(--color-med-secondary)]">
                      {user.firstName} {user.lastName}
                    </h3>
                    <p className="text-[var(--color-text-secondary)]">
                      {user.email}
                    </p>
                    <p className="text-sm text-[var(--color-text-secondary)]">
                      {user.phone}
                    </p>
                  </div>
                </div>

                <div className="mt-6 space-y-4 border-t border-[var(--color-border)] pt-6">
                  <p className="text-sm text-[var(--color-text-secondary)]">
                    Account management will be available when Clerk authentication is integrated.
                  </p>
                  <div className="flex gap-3">
                    <Button variant="outline" disabled>
                      Edit Profile
                    </Button>
                    <Button
                      variant="outline"
                      onClick={handleLogout}
                      className="text-[var(--color-med-danger)] hover:bg-red-50"
                    >
                      Sign Out
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </main>
      </div>

      {/* Mobile bottom nav */}
      {isMobile && <MobileNav />}
    </div>
  )
}
