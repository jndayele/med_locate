import Link from 'next/link'

const footerLinks = {
  product: [
    { href: '/', label: 'Home' },
    { href: '/explore', label: 'Explore Nearby' },
    { href: '/#how-it-works', label: 'How It Works' },
  ],
  support: [
    { href: '/faq', label: 'FAQ' },
    { href: '/contact', label: 'Contact Us' },
    { href: '/help', label: 'Help Center' },
  ],
  legal: [
    { href: '/privacy', label: 'Privacy Policy' },
    { href: '/terms', label: 'Terms of Service' },
  ],
}

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)] bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {/* Brand column */}
          <div className="col-span-2 md:col-span-1">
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
              <span className="font-serif text-xl font-bold text-[var(--color-med-secondary)]">
                MedLocate
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[var(--color-text-secondary)]">
              {"Ghana's fastest medicine finder. Search for any drug and instantly find nearby pharmacies that have it in stock."}
            </p>
          </div>

          {/* Product links */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-[var(--color-med-secondary)]">
              Product
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-med-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support links */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-[var(--color-med-secondary)]">
              Support
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-med-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal links */}
          <div>
            <h3 className="font-serif text-sm font-semibold text-[var(--color-med-secondary)]">
              Legal
            </h3>
            <ul className="mt-4 space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-secondary)] transition-colors hover:text-[var(--color-med-primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-[var(--color-border)] pt-8 md:flex-row">
          <p className="text-sm text-[var(--color-text-secondary)]">
            © {new Date().getFullYear()} MedLocate. All rights reserved.
          </p>
          <p className="text-sm text-[var(--color-text-secondary)]">
            Made with care in Ghana
          </p>
        </div>
      </div>
    </footer>
  )
}
