import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/modules/ServiceCard'
import { SEO } from '@/components/SEO'
import { servicesCopy } from '@/data/pageCopy'
import { services } from '@/data'

export const ServicesPage = () => (
  <>
    <SEO
      title="Services"
      path="/services"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Services', path: '/services' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={servicesCopy.eyebrow}
        title={servicesCopy.title}
        description={servicesCopy.description}
      />
      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What we ship"
          description="Blend any service line into a squad tailored to your stage. Every engagement has a dedicated product lead and transparent comms."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
        <SectionHeading title="Engagement models" description={servicesCopy.body} />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Discovery Sprint',
              description:
                '4-week partnership to validate opportunities, user needs, and business impact with a solid plan.',
              items: [
                'Research & synthesis',
                'Point-of-view + KPIs',
                'Roadmap + backlog',
              ],
            },
            {
              title: 'Product Squad',
              description:
                'Cross-functional team embedded with your org to ship net-new products or major initiatives.',
              items: [
                'Product lead + PMM',
                'Design + engineering pod',
                'Weekly demos & metrics',
              ],
            },
            {
              title: 'Scale Partner',
              description:
                'Dedicated extension of your team for optimization, experimentation, and enablement.',
              items: ['Experiment backlog', 'Observability & QA', 'Playbooks & training'],
            },
          ].map((model) => (
            <article
              key={model.title}
              className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card"
            >
              <h3 className="text-lg font-semibold text-brand-dark">{model.title}</h3>
              <p className="mt-2 text-sm text-brand-gray-600">{model.description}</p>
              <ul className="mt-4 space-y-2 text-sm text-brand-gray-500">
                {model.items.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>
    </div>
  </>
)
