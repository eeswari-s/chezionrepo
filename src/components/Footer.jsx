import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { company, nav, services } from '../data/site'
import { Logo, LinkedInIcon } from './ui'

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/65">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-light to-brand-dark" />
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand/25 blur-[90px]" />
      <div className="absolute left-40 top-40 h-40 w-40 rounded-full bg-white/10 blur-[70px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 pb-10 pt-14 sm:gap-12 sm:pb-12 sm:pt-20 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <div className="glass-dark relative inline-flex overflow-hidden rounded-2xl p-4 pr-6 sm:p-5 sm:pr-8">
            <span className="pointer-events-none absolute -left-10 -top-10 h-24 w-24 rounded-full bg-brand/40 blur-2xl" />
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
            <Logo light size="lg" className="relative" />
          </div>
          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            An emerging IT solutions and technology services company helping businesses grow through innovative, reliable and technology-driven solutions.
          </p>
          <a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"
            className="glass-dark mt-6 inline-grid h-11 w-11 place-items-center rounded-full text-white transition hover:!bg-brand">
            <LinkedInIcon />
          </a>
        </div>

        <div className="col-span-1 lg:col-span-2">
          <h4 className="mb-5 text-base font-semibold !text-white">Company</h4>
          <ul className="space-y-3 text-sm">
            {nav.filter(n => n.to !== '/services' && n.to !== '/').map(n => (
              <li key={n.to}><Link to={n.to} className="transition hover:text-brand-light">{n.label}</Link></li>
            ))}
          </ul>
        </div>

        <div className="col-span-1 lg:col-span-3">
          <h4 className="mb-5 text-base font-semibold !text-white">Services</h4>
          <ul className="space-y-3 text-sm">
            {services.map(s => (
              <li key={s.id}><Link to={`/services#${s.id}`} className="transition hover:text-brand-light">{s.title}</Link></li>
            ))}
          </ul>
        </div>

        <div className="col-span-2 lg:col-span-3">
          <h4 className="mb-5 text-base font-semibold !text-white">Contact</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" /><a href={company.mapLink} target="_blank" rel="noreferrer" className="hover:text-white">{company.address}</a></li>
            <li className="flex gap-3"><Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" />
              <span>{company.phones.map(p => <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="block hover:text-white">{p}</a>)}</span>
            </li>
            <li className="flex gap-3"><Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-light" /><a href={`mailto:${company.email}`} className="hover:text-white">{company.email}</a></li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-center text-xs sm:flex-row sm:text-left">
          <p>© {new Date().getFullYear()} {company.name}. All rights reserved.</p>
          <div className="flex items-center gap-5 sm:gap-6">
            <Link to="/privacy-policy" className="hover:text-white">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white">Terms & Conditions</Link>
            <motion.button whileHover={{ y: -3 }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="grid h-9 w-9 place-items-center rounded-full bg-brand text-white" aria-label="Back to top">
              <ArrowUp className="h-4 w-4" />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  )
}
