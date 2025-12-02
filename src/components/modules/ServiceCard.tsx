import type { Service } from '@/types/content'

type ServiceCardProps = {
  service: Service
}

export const ServiceCard = ({ service }: ServiceCardProps) => (
  <article className="flex h-full flex-col rounded-3xl border border-brand-gray-100 bg-white p-6 shadow-card transition hover:-translate-y-1 hover:shadow-subtle focus-within:-translate-y-1 focus-within:shadow-subtle">
    <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-light text-brand-dark">
      {service.icon?.toUpperCase()}
    </div>
    <h3 className="mt-6 text-xl font-semibold text-brand-dark">{service.title}</h3>
    <p className="mt-3 text-sm text-brand-gray-600">{service.description}</p>
    <ul className="mt-5 space-y-2 text-sm text-brand-gray-500">
      {service.deliverables.map((item) => (
        <li key={item} className="flex items-start gap-2">
          <span
            aria-hidden="true"
            className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-accent"
          />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  </article>
)
