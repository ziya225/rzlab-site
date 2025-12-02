import type { BlogPost } from '@/types/content'

export const blogPosts: BlogPost[] = [
  {
    id: 'future-proof',
    slug: 'future-proof-design-systems',
    title: 'Future-proof Design Systems for Scaling Products',
    summary:
      'How we use tokens, accessibility gates, and audits to keep multi-brand systems healthy.',
    publishedAt: '2025-10-12',
    readingTime: '6 min read',
    coverImage:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1400&q=80',
    tags: ['Design Systems', 'Accessibility'],
  },
  {
    id: 'shipping-faster',
    slug: 'shipping-faster-with-observability',
    title: 'Shipping Faster with Observability-first Engineering',
    summary:
      'Instrumenting products from sprint zero unlocks confident releases and faster iteration.',
    publishedAt: '2025-09-05',
    readingTime: '8 min read',
    coverImage:
      'https://images.unsplash.com/photo-1483478550801-ceba5fe50e8e?auto=format&fit=crop&w=1400&q=80',
    tags: ['Engineering', 'DevOps'],
  },
  {
    id: 'research-rituals',
    slug: 'standing-research-rituals',
    title: 'Standing Research Rituals for High-Growth Teams',
    summary:
      'A playbook for folding continuous discovery into busy roadmaps without slowing delivery.',
    publishedAt: '2025-07-22',
    readingTime: '5 min read',
    coverImage:
      'https://images.unsplash.com/photo-1520607162513-6c03c1c87c02?auto=format&fit=crop&w=1400&q=80',
    tags: ['Product', 'Research'],
  },
]
