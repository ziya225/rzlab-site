import type { ReactNode } from 'react'

type PageIntroProps = {
  eyebrow?: string
  title: string
  description: string
  children?: ReactNode
}

export const PageIntro = ({ eyebrow, title, description, children }: PageIntroProps) => (
  <section className="relative overflow-hidden bg-white">
    <div className="absolute inset-0 bg-gradient-to-b from-white via-brand-light to-white opacity-70" />
    <div className="relative mx-auto flex max-w-5xl flex-col gap-6 px-4 py-24 text-center sm:px-6 lg:px-8">
      {eyebrow ? (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-accent">
          {eyebrow}
        </p>
      ) : null}
      <div className="space-y-4">
        <h1 className="font-display text-4xl font-semibold text-brand-dark sm:text-5xl">
          {title}
        </h1>
        <p className="text-lg text-brand-gray-600 sm:text-xl">{description}</p>
      </div>
      {children ? <div className="mt-4">{children}</div> : null}
    </div>
  </section>
)
