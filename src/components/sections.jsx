import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { allTech } from '../data/site'
import { Button, Eyebrow, Reveal, ease } from './ui'

/* Inner page banner: photo with dark overlay */
export function PageHero({ eyebrow, title, highlight, sub, crumb, image = '/images/office.jpg' }) {
  return (
    <section className="relative overflow-hidden bg-ink pb-14 pt-32 sm:pb-24 sm:pt-48">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/45" />
      <div className="absolute bottom-0 left-0 h-1 w-1/3 bg-brand" />

      <motion.div
        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }}
        className="relative mx-auto max-w-7xl px-6"
      >
        <Eyebrow light>{eyebrow}</Eyebrow>
        <h1 className="mt-5 max-w-3xl text-4xl font-bold leading-[1.15] !text-white sm:text-5xl">
          {title} {highlight && <span className="text-brand-light">{highlight}</span>}
        </h1>
        {sub && <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/75">{sub}</p>}
        <nav className="mt-8 flex items-center gap-2 text-sm text-white/70">
          <Link to="/" className="transition hover:text-white">Home</Link>
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="font-semibold text-white">{crumb}</span>
        </nav>
      </motion.div>
    </section>
  )
}

/* Static technology strip */
export function TechStrip() {
  return (
    <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
      {allTech.map(t => (
        <span key={t} className="cursor-default rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-medium sm:px-4 sm:py-2 sm:text-sm text-body transition-all duration-300 hover:-translate-y-0.5 hover:border-brand hover:text-brand">
          {t}
        </span>
      ))}
    </div>
  )
}

/* Call-to-action banner */
export function CTA({ title = "Let's build something", highlight = 'great together', sub = 'Tell us about your business goals. We will help you find the right technology to reach them.' }) {
  return (
    <section className="bg-white px-6 py-14 sm:py-20">
      <Reveal>
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-2xl bg-ink px-6 py-10 sm:px-14 sm:py-14">
          <img src="/images/meeting.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/90 to-brand-dark/80" />
          <div className="absolute left-0 top-0 h-full w-1.5 bg-brand" />
          <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-bold leading-tight !text-white sm:text-4xl">
                {title} <span className="text-brand-light">{highlight}</span>
              </h2>
              <p className="mt-4 text-white/75">{sub}</p>
            </div>
            <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:gap-4">
              <Button to="/contact">Start a Project</Button>
              <Button to="/services" variant="ghostLight">Our Services</Button>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export function Stagger({ children, className = '' }) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '-40px' }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.07 } } }}
    >
      {children}
    </motion.div>
  )
}

/* Mobile: horizontal swipe rail with snap; sm and up: normal grid (add sm:grid-cols-* yourself) */
export const rail = '-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 px-6 pb-4 pt-2 no-scrollbar sm:mx-0 sm:grid sm:snap-none sm:overflow-visible sm:px-0 sm:pb-0 sm:pt-0'
export const railItem = 'w-[82%] shrink-0 snap-start sm:w-auto'

export const item = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
}
