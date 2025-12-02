import { Outlet } from 'react-router-dom'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const SiteLayout = () => (
  <div className="flex min-h-screen flex-col bg-brand-light text-brand-dark">
    <a
      href="#main-content"
      className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-md focus:bg-white focus:px-4 focus:py-2 focus:text-brand-dark"
    >
      Skip to main content
    </a>
    <Header />
    <main id="main-content" className="flex-1 pt-20">
      <Outlet />
    </main>
    <Footer />
  </div>
)
