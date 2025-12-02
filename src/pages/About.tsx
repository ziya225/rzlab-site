import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SEO } from '@/components/SEO'
import { aboutCopy } from '@/data/pageCopy'

export const AboutPage = () => (
  <>
    <SEO
      title="About"
      path="/about"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={aboutCopy.eyebrow}
        title={aboutCopy.title}
        description={aboutCopy.description}
      />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading title="Principles" description={aboutCopy.body} />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {[
            {
              title: 'Bravery with guardrails',
              description:
                'We prototype and validate quickly, but we always align experiments to real business outcomes.',
            },
            {
              title: 'Craft > complexity',
              description:
                'Strong taste and disciplined execution beat feature bloat. We sweat foundations like tokens, typography, and QA.',
            },
            {
              title: 'Co-ownership',
              description:
                'We embed with your team, over-communicate asynchronously, and share the roadmap in documents—not meetings.',
            },
            {
              title: 'Accessibility by default',
              description:
                'Every deliverable ships with WCAG checks, keyboard flows, and prefers-reduced-motion support.',
            },
          ].map((principle) => (
            <article
              key={principle.title}
              className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card"
            >
              <h3 className="text-lg font-semibold text-brand-dark">{principle.title}</h3>
              <p className="mt-2 text-sm text-brand-gray-600">{principle.description}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <SectionHeading
          title="How we work"
          description="Clear phases keep momentum without sacrificing craft."
        />
        <div className="mt-8 space-y-6">
          {[
            {
              title: '01. Discover',
              body: 'Research, align, and define the opportunity with voices from product, engineering, and customers.',
            },
            {
              title: '02. Design & validate',
              body: 'Translate insights into systemized design, motion, and prototypes tested with real users.',
            },
            {
              title: '03. Build & launch',
              body: 'Pair engineers and designers in the same pod with reviews, QA, and instrumentation at every step.',
            },
            {
              title: '04. Learn & optimize',
              body: 'Ship, measure, and iterate with dashboards, experiment backlogs, and enablement for internal teams.',
            },
          ].map((phase) => (
            <div
              key={phase.title}
              className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card"
            >
              <h3 className="text-lg font-semibold text-brand-dark">{phase.title}</h3>
              <p className="mt-2 text-brand-gray-600">{phase.body}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  </>
)
