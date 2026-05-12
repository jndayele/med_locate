'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Eye, EyeOff, Loader2, ShieldCheck, Phone, BadgeCheck } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { useAppStore } from '@/lib/store'

const signUpSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters'),
  email: z.string().email('Enter a valid email address'),
  phone: z
    .string()
    .regex(
      /^(\+233|0)[0-9]{9}$/,
      'Enter a valid Ghana phone number (0XXXXXXXXX or +233XXXXXXXXX)'
    ),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

type SignUpFormData = z.infer<typeof signUpSchema>

const trustBadges = [
  { icon: BadgeCheck, label: '200+ Pharmacies' },
  { icon: Phone, label: 'SMS Confirmation' },
  { icon: ShieldCheck, label: 'Free to Use' },
]

export default function SignUpPage() {
  const router = useRouter()
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  
  const { login } = useAppStore()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignUpFormData>({
    resolver: zodResolver(signUpSchema),
  })

  const onSubmit = async (data: SignUpFormData) => {
    setIsLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))
    
    // Create user and log in
    login({
      id: `user_${Date.now()}`,
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      phone: data.phone,
    })
    
    setIsLoading(false)
    router.push('/')
  }

  return (
    <div className="flex min-h-screen">
      {/* Left panel - Branding */}
      <div className="relative hidden w-2/5 flex-col bg-gradient-to-br from-[var(--color-med-primary)] to-[var(--color-med-secondary)] p-8 lg:flex">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white/20">
            <svg
              width="24"
              height="24"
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
          <span className="font-serif text-xl font-bold text-white">MedLocate</span>
        </Link>

        {/* Content */}
        <div className="flex flex-1 flex-col justify-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h1 className="font-serif text-4xl font-bold leading-tight text-white">
              {"Ghana's Fastest Medicine Finder"}
            </h1>
            <p className="mt-4 text-lg text-white/80">
              Join thousands of Ghanaians who find their medicine faster with MedLocate.
            </p>
          </motion.div>

          {/* Features list */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="mt-12 space-y-4"
          >
            {[
              'Search for any medication instantly',
              'Find pharmacies with real-time stock',
              'Reserve your medicine in seconds',
              'Get SMS confirmation',
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-3 text-white/90">
                <div className="flex h-6 w-6 items-center justify-center rounded-full bg-white/20">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 12 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M2 6.5L4.5 9L10 3"
                      stroke="white"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
                {feature}
              </div>
            ))}
          </motion.div>
        </div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex items-center gap-6"
        >
          {trustBadges.map((badge) => (
            <div key={badge.label} className="flex items-center gap-2 text-white/80">
              <badge.icon className="h-5 w-5" />
              <span className="text-sm">{badge.label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Right panel - Form */}
      <div className="flex flex-1 flex-col justify-center px-4 py-12 sm:px-6 lg:px-20">
        <div className="mx-auto w-full max-w-sm">
          {/* Mobile logo */}
          <Link href="/" className="mb-8 flex items-center gap-2 lg:hidden">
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
            <span className="font-serif text-xl font-bold text-[var(--color-med-secondary)]">
              MedLocate
            </span>
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h2 className="font-serif text-2xl font-bold text-[var(--color-med-secondary)]">
              Create an account
            </h2>
            <p className="mt-2 text-[var(--color-text-secondary)]">
              Start finding your medicine faster
            </p>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            onSubmit={handleSubmit(onSubmit)}
            className="mt-8 space-y-4"
          >
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label
                  htmlFor="firstName"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  First Name
                </label>
                <Input
                  id="firstName"
                  {...register('firstName')}
                  placeholder="Kwame"
                  className={errors.firstName ? 'border-[var(--color-med-danger)]' : ''}
                />
                {errors.firstName && (
                  <p className="mt-1 text-xs text-[var(--color-med-danger)]">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="lastName"
                  className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
                >
                  Last Name
                </label>
                <Input
                  id="lastName"
                  {...register('lastName')}
                  placeholder="Asante"
                  className={errors.lastName ? 'border-[var(--color-med-danger)]' : ''}
                />
                {errors.lastName && (
                  <p className="mt-1 text-xs text-[var(--color-med-danger)]">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
              >
                Email
              </label>
              <Input
                id="email"
                type="email"
                {...register('email')}
                placeholder="you@example.com"
                className={errors.email ? 'border-[var(--color-med-danger)]' : ''}
              />
              {errors.email && (
                <p className="mt-1 text-sm text-[var(--color-med-danger)]">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="phone"
                className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
              >
                Phone Number
              </label>
              <Input
                id="phone"
                {...register('phone')}
                placeholder="0XXXXXXXXX"
                className={errors.phone ? 'border-[var(--color-med-danger)]' : ''}
              />
              {errors.phone && (
                <p className="mt-1 text-sm text-[var(--color-med-danger)]">
                  {errors.phone.message}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-sm font-medium text-[var(--color-text-primary)]"
              >
                Password
              </label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  {...register('password')}
                  placeholder="Create a password"
                  className={`pr-10 ${errors.password ? 'border-[var(--color-med-danger)]' : ''}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--color-text-secondary)]"
                >
                  {showPassword ? (
                    <EyeOff className="h-5 w-5" />
                  ) : (
                    <Eye className="h-5 w-5" />
                  )}
                </button>
              </div>
              {errors.password && (
                <p className="mt-1 text-sm text-[var(--color-med-danger)]">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-2">
              <input
                type="checkbox"
                id="terms"
                className="mt-1 h-4 w-4 rounded border-[var(--color-border)] text-[var(--color-med-primary)] focus:ring-[var(--color-med-primary)]"
              />
              <label
                htmlFor="terms"
                className="text-sm text-[var(--color-text-secondary)]"
              >
                I agree to the{' '}
                <Link
                  href="/terms"
                  className="font-medium text-[var(--color-med-primary)] hover:underline"
                >
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link
                  href="/privacy"
                  className="font-medium text-[var(--color-med-primary)] hover:underline"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full bg-[var(--color-med-primary)] text-white hover:bg-[var(--color-med-primary-light)]"
            >
              {isLoading ? <Loader2 className="h-5 w-5 animate-spin" /> : 'Create Account'}
            </Button>
          </motion.form>

          <p className="mt-6 text-center text-sm text-[var(--color-text-secondary)]">
            Already have an account?{' '}
            <Link
              href="/sign-in"
              className="font-medium text-[var(--color-med-primary)] hover:underline"
            >
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
