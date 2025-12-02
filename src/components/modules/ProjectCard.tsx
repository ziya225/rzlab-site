import { Link } from 'react-router-dom'
import type { CaseStudy } from '@/types/content'

type ProjectCardProps = {
  project: CaseStudy
}

export const ProjectCard = ({ project }: ProjectCardProps) => (
  <article className="group flex h-full flex-col overflow-hidden rounded-[2.5rem] border border-brand-gray-100 bg-white shadow-card">
    <div className="relative">
      <img
        src={project.heroImage}
        alt={project.title}
        className="h-64 w-full object-cover transition duration-300 group-hover:scale-[1.03]"
        loading="lazy"
      />
      <div className="absolute left-5 top-5 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-brand-dark">
        {project.industry}
      </div>
    </div>
    <div className="flex flex-1 flex-col gap-4 p-6">
      <div>
        <h3 className="text-xl font-semibold text-brand-dark">{project.title}</h3>
        <p className="mt-2 text-sm text-brand-gray-600">{project.summary}</p>
      </div>
      <div className="mt-auto flex flex-wrap gap-2 text-xs text-brand-gray-500">
        {project.stack.slice(0, 4).map((item) => (
          <span key={item} className="rounded-full bg-brand-light px-3 py-1">
            {item}
          </span>
        ))}
      </div>
      <Link
        to={`/case-studies/${project.slug}`}
        className="text-sm font-semibold text-brand-accent underline-offset-4 transition hover:underline"
      >
        View case study →
      </Link>
    </div>
  </article>
)
