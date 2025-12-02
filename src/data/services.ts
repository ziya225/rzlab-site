import type { Service } from '@/types/content'

export const services: Service[] = [
  {
    id: 'strategy',
    title: 'Product Strategy & Research',
    description:
      'Define the right problems to solve, prioritize roadmaps, and align stakeholders around measurable success.',
    icon: 'strategy',
    deliverables: [
      'Customer and market research',
      'North-star KPI modeling',
      'Product opportunity workshops',
      '12-week prioritized roadmap',
    ],
  },
  {
    id: 'design',
    title: 'Brand & Experience Design',
    description:
      'Create expressive visual systems, design systems, and UX flows that convert across devices.',
    icon: 'design',
    deliverables: [
      'Brand systems & messaging',
      'Design systems with tokens',
      'Hi-fi prototypes & motion',
      'Accessibility + QA passes',
    ],
  },
  {
    id: 'engineering',
    title: 'Full-Stack Engineering',
    description:
      'Ship scalable web and mobile experiences with automated testing, observability, and DevOps baked in.',
    icon: 'engineering',
    deliverables: [
      'Technical architecture',
      'Modern web/mobile builds',
      'QA automation & monitoring',
      'CI/CD and launch readiness',
    ],
  },
  {
    id: 'growth',
    title: 'Growth & Optimization',
    description:
      'Run experiments, improve performance, and coach internal teams on sustainable velocity.',
    icon: 'growth',
    deliverables: [
      'Experiment design + ops',
      'Performance & SEO audits',
      'Retention program design',
      'Team enablement & training',
    ],
  },
]
