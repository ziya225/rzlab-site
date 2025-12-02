export type NavItem = {
  label: string
  path: string
}

export const primaryNav: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Work', path: '/work' },
  { label: 'Team', path: '/team' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

export const footerNav = {
  explore: [
    { label: 'Case Studies', path: '/portfolio' },
    { label: 'Blog', path: '/blog' },
    { label: 'Careers', path: '/about#careers' },
    { label: 'Press Kit', path: '/about#press' },
  ],
  services: [
    { label: 'Product Strategy', path: '/services#strategy' },
    { label: 'Product Design', path: '/services#design' },
    { label: 'Engineering', path: '/services#engineering' },
    { label: 'Growth & Optimization', path: '/services#growth' },
  ],
}
