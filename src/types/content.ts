export type CTA = {
  label: string
  href: string
}

export type Service = {
  id: string
  title: string
  description: string
  icon?: string
  deliverables: string[]
}

export type CaseStudy = {
  id: string
  slug: string
  title: string
  summary: string
  heroImage: string
  industry: string
  timeline: string
  stack: string[]
  results: string[]
  role: string
  featured?: boolean
}

export type TeamMember = {
  id: string
  name: string
  role: string
  bio: string
  headshot: string
  socials?: {
    linkedin?: string
    dribbble?: string
    behance?: string
  }
}

export type Testimonial = {
  id: string
  quote: string
  author: string
  role: string
  company: string
  avatar: string
}

export type BlogPost = {
  id: string
  slug: string
  title: string
  summary: string
  publishedAt: string
  readingTime: string
  coverImage: string
  tags: string[]
}
