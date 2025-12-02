import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import type { Testimonial } from '@/types/content'
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion'

type TestimonialSliderProps = {
  items: Testimonial[]
}

export const TestimonialSlider = ({ items }: TestimonialSliderProps) => {
  const [index, setIndex] = useState(0)
  const prefersReducedMotion = usePrefersReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) return
    const id = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % items.length)
    }, 6000)
    return () => window.clearInterval(id)
  }, [items.length, prefersReducedMotion])

  const next = () => setIndex((prev) => (prev + 1) % items.length)
  const prev = () => setIndex((prev) => (prev - 1 + items.length) % items.length)

  return (
    <div className="relative overflow-hidden rounded-[2.5rem] bg-brand-dark px-6 py-10 text-white sm:px-10">
      <AnimatePresence initial={false}>
        <motion.figure
          key={items[index].id}
          initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: prefersReducedMotion ? 0 : -20 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
          aria-live="polite"
        >
          <p className="text-lg leading-relaxed">“{items[index].quote}”</p>
          <figcaption className="mt-6 text-sm uppercase tracking-[0.3em] text-brand-accent">
            {items[index].author} · {items[index].role} · {items[index].company}
          </figcaption>
        </motion.figure>
      </AnimatePresence>
      <div className="mt-8 flex items-center gap-3">
        <button
          type="button"
          onClick={prev}
          className="rounded-full border border-white/30 p-3 transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Prev
        </button>
        <button
          type="button"
          onClick={next}
          className="rounded-full border border-white/30 p-3 transition hover:border-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          Next
        </button>
        <div className="ml-auto flex gap-1">
          {items.map((item, idx) => (
            <span
              key={item.id}
              className={`h-1.5 w-6 rounded-full ${
                idx === index ? 'bg-brand-accent' : 'bg-white/30'
              }`}
              aria-hidden="true"
            />
          ))}
        </div>
      </div>
    </div>
  )
}
