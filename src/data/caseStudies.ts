import type { CaseStudy } from '@/types/content'

export const caseStudies: CaseStudy[] = [
  {
    id: 'aurora-commerce',
    slug: 'aurora-commerce-platform',
    title: 'Aurora Commerce Platform',
    summary:
      'Unified B2B marketplace for independent retailers with dynamic pricing, logistics visibility, and embedded financing.',
    heroImage:
      'https://images.unsplash.com/photo-1520607162513-77705c0f0d4a?auto=format&fit=crop&w=1400&q=80',
    industry: 'B2B Marketplace',
    timeline: '16 weeks',
    stack: ['Next.js', 'NestJS', 'PostgreSQL', 'Stripe', 'Tailwind CSS'],
    results: [
      '24% increase in average order value after launch',
      'Reduced checkout abandonment by 38%',
      'Introduced modular design system used across 3 squads',
    ],
    role: 'Product strategy, UX/UI, full-stack build, and launch ops',
    featured: true,
  },
  {
    id: 'novabank-mobile',
    slug: 'novabank-mobile-redesign',
    title: 'NovaBank Mobile Redesign',
    summary:
      'Human-centered mobile banking app with goal-based saving, predictive cashflow, and contextual education.',
    heroImage:
      'https://images.unsplash.com/photo-1520607162513-6c03c1c87c02?auto=format&fit=crop&w=1400&q=80',
    industry: 'Fintech',
    timeline: '20 weeks',
    stack: ['React Native', 'TypeScript', 'GraphQL', 'Amplitude'],
    results: [
      'Onboarded 140k users in first 90 days',
      'Customer support tickets dropped 31%',
      'Earned App Store 4.8 rating with accessibility upgrades',
    ],
    role: 'Experience strategy, motion design, mobile engineering oversight',
    featured: true,
  },
  {
    id: 'holomeet',
    slug: 'holomeet-collaboration',
    title: 'HoloMeet Collaboration Suite',
    summary:
      'Cross-platform workspace for hybrid teams with spatial canvases, async video notes, and AI summaries.',
    heroImage:
      'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1400&q=80',
    industry: 'Collaboration',
    timeline: '14 weeks',
    stack: ['Vite', 'WebRTC', 'Supabase', 'AWS Lambda'],
    results: [
      'Cut meeting follow-up time by 45%',
      'Enabled 3.2M async video notes per month',
      'Achieved Lighthouse 98 performance score',
    ],
    role: 'Design systems, front-end engineering, and QA automation',
  },
  {
    id: 'terrapulse',
    slug: 'terrapulse-climate-platform',
    title: 'TerraPulse Climate Intelligence',
    summary:
      'Spatial analytics platform that brings real-time climate signals and supply chain alerts to sustainability leads.',
    heroImage:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    industry: 'Climate & Sustainability',
    timeline: '18 weeks',
    stack: ['Remix', 'Mapbox', 'Planet Labs API', 'AWS SageMaker'],
    results: [
      'Carbon risk modeling adopted by 12 enterprise accounts',
      'Automated reporting saved ops team 40 hrs/month',
      'Raised Series B with product showcased in investor deck',
    ],
    role: 'Data visualization, product design, and API integration',
  },
]
