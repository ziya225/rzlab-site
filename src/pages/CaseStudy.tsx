import { useParams } from 'react-router-dom'
import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { SEO } from '@/components/SEO'
import { caseStudyCopy } from '@/data/pageCopy'
import { caseStudies } from '@/data'

export const CaseStudyPage = () => {
  const { slug } = useParams<{ slug: string }>()
  const project = caseStudies.find((entry) => entry.slug === slug)

  return (
    <>
      <SEO
        title={project ? `${project.title} Case Study` : 'Case Study'}
        description={project?.summary ?? caseStudyCopy.description}
        path={`/case-studies/${slug ?? ''}`}
        type="article"
        breadcrumbs={[
          { name: 'Home', path: '/' },
          { name: 'Work', path: '/work' },
          { name: project?.title ?? 'Case Study', path: `/case-studies/${slug ?? ''}` },
        ]}
        structuredData={
          project
            ? [
                {
                  '@context': 'https://schema.org',
                  '@type': 'CreativeWork',
                  name: project.title,
                  description: project.summary,
                  industry: project.industry,
                  timeRequired: project.timeline,
                },
              ]
            : []
        }
      />
      <div className="space-y-16">
        <PageIntro
          eyebrow={caseStudyCopy.eyebrow}
          title={caseStudyCopy.title}
          description={caseStudyCopy.description}
        />
        <section className="mx-auto max-w-5xl px-4 pb-24 text-brand-gray-600 sm:px-6 lg:px-8">
          {project ? (
            <>
              <img
                src={project.heroImage}
                alt={project.title}
                className="h-80 w-full rounded-[2.5rem] object-cover"
              />
              <SectionHeading title={project.title} description={project.summary} />
              <div className="mt-8 grid gap-6 md:grid-cols-2">
                <article className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
                    Project details
                  </h3>
                  <ul className="mt-4 space-y-2 text-sm">
                    <li>Industry: {project.industry}</li>
                    <li>Timeline: {project.timeline}</li>
                    <li>Role: {project.role}</li>
                  </ul>
                </article>
                <article className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card">
                  <h3 className="text-sm font-semibold uppercase tracking-[0.3em] text-brand-accent">
                    Stack
                  </h3>
                  <div className="mt-4 flex flex-wrap gap-2 text-xs text-brand-gray-600">
                    {project.stack.map((item) => (
                      <span key={item} className="rounded-full bg-brand-light px-3 py-1">
                        {item}
                      </span>
                    ))}
                  </div>
                </article>
              </div>
              <SectionHeading title="Results" description="Highlights from the launch." />
              <ul className="mt-6 space-y-3 text-brand-gray-700">
                {project.results.map((result) => (
                  <li key={result} className="flex gap-3">
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-accent" />
                    <span>{result}</span>
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <>
              <p>Currently viewing slug: {slug}</p>
              <p className="mt-4">{caseStudyCopy.body}</p>
            </>
          )}
        </section>
      </div>
    </>
  )
}
