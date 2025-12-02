import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { PageIntro } from '@/components/common/PageIntro'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ProjectCard } from '@/components/modules/ProjectCard'
import { FilterPills } from '@/components/modules/FilterPills'
import { SEO } from '@/components/SEO'
import { portfolioCopy } from '@/data/pageCopy'
import { caseStudies } from '@/data'

export const PortfolioPage = () => (
  <>
    <SEO
      title="Work"
      path="/work"
      breadcrumbs={[
        { name: 'Home', path: '/' },
        { name: 'Work', path: '/work' },
      ]}
    />
    <div className="space-y-16">
      <PageIntro
        eyebrow={portfolioCopy.eyebrow}
        title={portfolioCopy.title}
        description={portfolioCopy.description}
      />
      <PortfolioSection />
    </div>
  </>
)

const PortfolioSection = () => {
  const industries = useMemo(
    () => ['All', ...Array.from(new Set(caseStudies.map((cs) => cs.industry)))],
    [],
  )
  const [activeFilter, setActiveFilter] = useState('All')
  const filteredProjects = caseStudies.filter(
    (project) => activeFilter === 'All' || project.industry === activeFilter,
  )

  return (
    <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6 lg:px-8">
      <SectionHeading title="Filter by industry" description={portfolioCopy.body} />
      <div className="mt-6">
        <FilterPills
          filters={industries}
          active={activeFilter}
          onChange={setActiveFilter}
        />
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {filteredProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
      <div className="mt-10 rounded-3xl bg-brand-dark/5 p-6 text-brand-gray-600">
        <p>
          Need a deeper dive into a particular problem space?{' '}
          <Link
            to="/contact"
            className="font-semibold text-brand-accent underline-offset-4 hover:underline"
          >
            Book a working session
          </Link>{' '}
          and we will assemble a tailored walkthrough.
        </p>
      </div>
    </section>
  )
}
