import clsx from 'clsx'

type FilterPillsProps = {
  filters: string[]
  active: string
  onChange: (value: string) => void
}

export const FilterPills = ({ filters, active, onChange }: FilterPillsProps) => (
  <div className="flex flex-wrap gap-3">
    {filters.map((filter) => (
      <button
        key={filter}
        type="button"
        onClick={() => onChange(filter)}
        aria-pressed={active === filter}
        className={clsx(
          'rounded-full border px-4 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-accent',
          active === filter
            ? 'border-brand-dark bg-brand-dark text-white'
            : 'border-brand-gray-200 bg-white text-brand-gray-600 hover:border-brand-dark/40',
        )}
      >
        {filter}
      </button>
    ))}
  </div>
)
