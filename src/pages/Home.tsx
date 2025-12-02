import { Link } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/SectionHeading'
import { ServiceCard } from '@/components/modules/ServiceCard'
import { ProjectCard } from '@/components/modules/ProjectCard'
import { TestimonialSlider } from '@/components/modules/TestimonialSlider'
import { TeamMemberCard } from '@/components/modules/TeamMemberCard'
import { BlogCard } from '@/components/modules/BlogCard'
import { SEO } from '@/components/SEO'
import { homeCopy } from '@/data/pageCopy'
import { services, caseStudies, testimonials, teamMembers, blogPosts } from '@/data'

const featuredProjects = caseStudies.filter((project) => project.featured).slice(0, 3)
const featuredServices = services.slice(0, 3)
const featuredTeam = teamMembers.slice(0, 3)
const featuredPosts = blogPosts.slice(0, 3)

export const HomePage = () => (
  <>
    <SEO
      title="Digital products that scale"
      path="/"
      breadcrumbs={[{ name: 'Home', path: '/' }]}
      includeOrganization
    />
    <div className="space-y-24">
      <section className="relative overflow-hidden bg-brand-dark text-white">
        <div className="absolute inset-0 opacity-40" aria-hidden="true">
          <div className="h-full w-full bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.25),_transparent_55%)]" />
        </div>
        <div className="relative mx-auto flex max-w-6xl flex-col gap-10 px-4 py-24 sm:px-6 lg:px-8 lg:flex-row lg:items-center">
          <div className="space-y-6 lg:flex-1">
            <p className="text-sm uppercase tracking-[0.3em] text-brand-secondary">
              {homeCopy.eyebrow}
            </p>
            <h1 className="font-display text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              {homeCopy.title}
            </h1>
            <p className="text-lg text-white/80">{homeCopy.description}</p>
            <div className="flex flex-wrap gap-4">
              <Button href={homeCopy.primaryCta.href}>{homeCopy.primaryCta.label}</Button>
              <Button
                href={homeCopy.secondaryCta.href}
                variant="secondary"
                className="border-white/40"
              >
                {homeCopy.secondaryCta.label}
              </Button>
            </div>
          </div>
          <div className="grid flex-1 gap-6 rounded-3xl border border-white/15 bg-white/5 p-8 backdrop-blur">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-white/70">Focus</p>
              <p className="text-lg text-white/90">{homeCopy.focus}</p>
            </div>
            <div className="grid gap-6 sm:grid-cols-3">
              {homeCopy.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="text-sm text-white/70">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="How we partner"
          title={homeCopy.pillarHeading}
          description={homeCopy.pillarSubtitle}
        />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {homeCopy.pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-subtle"
            >
              <h3 className="text-xl font-semibold text-brand-dark">{pillar.title}</h3>
              <p className="mt-3 text-sm text-brand-gray-600">{pillar.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Capabilities"
          title="Strategy, design, and delivery under one roof"
          description="Choose a single capability or spin up a full-stack squad. Engagements stay transparent with async comms, shared roadmaps, and weekly demos."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/services"
            className="text-sm font-semibold text-brand-accent underline-offset-4 hover:underline"
          >
            Explore all services →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Shipped with RZ Lab"
          description="Case studies show how we pair design and engineering craft with real business outcomes."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link
            to="/work"
            className="text-sm font-semibold text-brand-accent underline-offset-4 hover:underline"
          >
            View more case studies →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          align="center"
          eyebrow="Testimonials"
          title="Loved by product leaders"
          description="Client partners count on RZ Lab for craft, pace, and proactive communication."
        />
        <div className="mt-10">
          <TestimonialSlider items={testimonials} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Team"
          title="Small, senior, and embedded"
          description="Meet a few of the builders leading product, design, and engineering across RZ Lab."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredTeam.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pb-24">
        <SectionHeading
          eyebrow="Insights"
          title="Ways of working in the open"
          description="Notes from our studio on product strategy, design systems, accessibility, and high-velocity delivery."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {featuredPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </section>
    </div>
  </>
)
