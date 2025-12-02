import { Helmet } from 'react-helmet-async'
import { siteConfig } from '@/config/site'
import { organizationSchema } from '@/lib/schema'

type Breadcrumb = {
  name: string
  path: string
}

type SEOProps = {
  title?: string
  description?: string
  path?: string
  image?: string
  type?: 'website' | 'article'
  breadcrumbs?: Breadcrumb[]
  structuredData?: Record<string, unknown>[]
  includeOrganization?: boolean
}

export const SEO = ({
  title,
  description,
  path = '/',
  image,
  type = 'website',
  breadcrumbs,
  structuredData = [],
  includeOrganization = false,
}: SEOProps) => {
  const metaTitle = title ? `${title} | ${siteConfig.name}` : siteConfig.title
  const metaDescription = description ?? siteConfig.description
  const canonicalUrl = `${siteConfig.url}${path}`
  const imageUrl = image?.startsWith('http')
    ? image
    : `${siteConfig.url}${image ?? siteConfig.defaultOgImage}`

  const jsonLd: Record<string, unknown>[] = [...structuredData]

  if (includeOrganization) {
    jsonLd.push(organizationSchema)
  }

  if (breadcrumbs && breadcrumbs.length > 0) {
    jsonLd.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: breadcrumbs.map((crumb, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: crumb.name,
        item: `${siteConfig.url}${crumb.path}`,
      })),
    })
  }

  return (
    <Helmet>
      <title>{metaTitle}</title>
      <meta name="description" content={metaDescription} />
      <link rel="canonical" href={canonicalUrl} />

      <meta property="og:title" content={metaTitle} />
      <meta property="og:description" content={metaDescription} />
      <meta property="og:url" content={canonicalUrl} />
      <meta property="og:type" content={type} />
      <meta property="og:image" content={imageUrl} />

      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={metaTitle} />
      <meta name="twitter:description" content={metaDescription} />
      <meta name="twitter:image" content={imageUrl} />

      {jsonLd.map((schema, index) => (
        <script
          key={index}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      ))}
    </Helmet>
  )
}
