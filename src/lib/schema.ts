import { siteConfig } from '@/config/site'

export const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: siteConfig.name,
  url: siteConfig.url,
  logo: `${siteConfig.url}${siteConfig.logo}`,
  sameAs: Object.values(siteConfig.social),
  contactPoint: [
    {
      '@type': 'ContactPoint',
      email: siteConfig.contact.email,
      contactType: 'sales',
      telephone: siteConfig.contact.phone,
    },
  ],
}
