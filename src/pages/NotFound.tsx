import { Link } from 'react-router-dom'

export const NotFoundPage = () => (
  <div className="flex flex-col items-center justify-center gap-6 px-4 py-24 text-center">
    <p className="text-sm uppercase tracking-[0.35em] text-brand-accent">404</p>
    <h1 className="font-display text-4xl text-brand-dark">This page has left the lab.</h1>
    <p className="max-w-md text-brand-gray-600">
      The URL you tried to visit does not exist. Double-check the link or head back to the
      homepage.
    </p>
    <Link
      to="/"
      className="rounded-full bg-brand-dark px-6 py-3 text-sm font-semibold text-white transition hover:-translate-y-0.5"
    >
      Go home
    </Link>
  </div>
)
