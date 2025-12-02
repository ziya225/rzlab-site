type SectionHeadingProps = {
  eyebrow?: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export const SectionHeading = ({
  eyebrow,
  title,
  description,
  align = 'left',
}: SectionHeadingProps) => (
  <div className={align === 'center' ? 'text-center' : 'text-left'}>
    {eyebrow ? (
      <p className="text-xs font-semibold uppercase tracking-[0.35em] text-brand-accent">
        {eyebrow}
      </p>
    ) : null}
    <h2 className="mt-3 font-display text-3xl text-brand-dark sm:text-4xl">{title}</h2>
    {description ? <p className="mt-3 text-brand-gray-600">{description}</p> : null}
  </div>
)
