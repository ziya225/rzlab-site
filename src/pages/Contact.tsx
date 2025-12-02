import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ContactForm } from '@/components/forms/ContactForm'
import { SEO } from '@/components/SEO'
import { contactCopy } from '@/data/pageCopy'
import { siteConfig } from '@/config/site'

export const ContactPage = () => (
  <>
    <SEO
      title="Contact"
      path="/contact"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Contact', path: '/contact' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={contactCopy.eyebrow}
        title={contactCopy.title}
        description={contactCopy.description}
      />
      <section className="mx-auto max-w-6xl px-4 pb-24 text-brand-gray-600 sm:px-6 lg:px-8">
        <SectionHeading title="Reach out" description={contactCopy.body} />
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <article className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Email
            </h3>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="mt-3 block text-lg font-semibold text-brand-dark"
            >
              {siteConfig.contact.email}
            </a>
          </article>
          <article className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              Phone
            </h3>
            <p className="mt-3 text-lg font-semibold text-brand-dark">
              {siteConfig.contact.phone}
            </p>
          </article>
          <article className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card">
            <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
              HQ
            </h3>
            <p className="mt-3 text-brand-gray-700">{siteConfig.contact.address}</p>
          </article>
        </div>
        <div className="mt-10 rounded-3xl bg-brand-dark/5 p-6">
          <p className="text-brand-gray-700">
            Prefer async? Drop us a Loom, FigJam, or Notion doc—whatever paints the
            clearest picture. We respond within two business days.
          </p>
        </div>
        <div className="mt-10">
          <ContactForm />
        </div>
      </section>
    </div>
  </>
)
