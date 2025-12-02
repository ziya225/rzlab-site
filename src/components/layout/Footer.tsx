import { footerNav } from '@/config/navigation'
import { siteConfig } from '@/config/site'

export const Footer = () => (
  <footer className="bg-brand-dark text-white">
    <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <img
            src="/assets/logo-rzlab.svg"
            alt="RZ Lab logo"
            className="mb-4 h-9 w-auto"
          />
          <p className="text-sm text-white/70">{siteConfig.description}</p>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {footerNav.explore.map((item) => (
              <li key={item.path}>
                <a href={item.path} className="transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
            Services
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            {footerNav.services.map((item) => (
              <li key={item.path}>
                <a href={item.path} className="transition hover:text-white">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-widest text-brand-accent">
            Contact
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/70">
            <li>
              <a href={`mailto:${siteConfig.contact.email}`}>
                {siteConfig.contact.email}
              </a>
            </li>
            <li>{siteConfig.contact.phone}</li>
            <li>{siteConfig.contact.address}</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/50">
        © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
      </div>
    </div>
  </footer>
)
