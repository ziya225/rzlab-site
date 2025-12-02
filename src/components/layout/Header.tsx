import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline'
import { primaryNav } from '@/config/navigation'
import { ThemeToggle } from '@/components/layout/ThemeToggle'

const baseLinkClasses =
  'text-sm font-medium tracking-tight transition hover:text-brand-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent'

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileOpen, setIsMobileOpen] = useState(false)
  const location = useLocation()
  const isHome = location.pathname === '/'
  const isTransparent = isHome && !isScrolled

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const closeMobileMenu = () => setIsMobileOpen(false)

  const getLinkClasses = (
    isActive: boolean,
    variant: 'desktop' | 'mobile' = 'desktop',
  ) => {
    const transparentContext = variant === 'desktop' ? isTransparent : false
    const inactiveColor = transparentContext ? 'text-brand-dark/80' : 'text-white/80'
    return `${baseLinkClasses} ${isActive ? 'text-brand-accent' : inactiveColor}`
  }

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all ${
        isTransparent
          ? 'bg-transparent text-white'
          : 'bg-brand-dark/95 text-white shadow-card backdrop-blur-xl'
      }`}
      aria-label="Site navigation"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link to="/" className="inline-flex items-center gap-3">
          <img src="/assets/logo-rzlab.svg" alt="RZ Lab logo" className="h-8 w-auto" />
          <span className="sr-only">RZ Lab</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {primaryNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) => getLinkClasses(isActive)}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden rounded-full bg-brand-accent px-5 py-2 text-sm font-semibold text-brand-dark shadow-subtle transition hover:-translate-y-0.5 hover:shadow-card focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent md:inline-flex"
          >
            Get a Quote
          </Link>
          <div className={isTransparent ? '' : 'text-white'}>
            <ThemeToggle />
          </div>
          <button
            type="button"
            className="md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={isMobileOpen}
            onClick={() => setIsMobileOpen((prev) => !prev)}
          >
            {isMobileOpen ? (
              <XMarkIcon className="h-7 w-7 text-white" />
            ) : (
              <Bars3Icon className="h-7 w-7 text-white" />
            )}
          </button>
        </div>
      </div>

      <div
        className={`md:hidden ${isMobileOpen ? 'block' : 'hidden'} bg-brand-dark/95 backdrop-blur-lg`}
      >
        <nav className="space-y-4 px-6 py-6">
          {primaryNav.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeMobileMenu}
              className={({ isActive }) => `${getLinkClasses(isActive, 'mobile')} block`}
            >
              {item.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={closeMobileMenu}
            className="block rounded-full bg-brand-accent px-5 py-3 text-center text-sm font-semibold text-brand-dark"
          >
            Get a Quote
          </Link>
        </nav>
      </div>
    </header>
  )
}
