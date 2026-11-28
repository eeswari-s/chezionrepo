import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUp, Mail, MapPin, Phone } from 'lucide-react'
import { company, nav, services } from '../data/site'
import { LinkedInIcon } from './ui'

/* Animated logo video in a glass frame. Loads only when the footer comes near the screen,
   plays while visible and pauses when scrolled away. Slight zoom hides the video's corner watermark. */
function LogoVideo() {
  const ref = useRef(null)

  useEffect(() => {
    const v = ref.current
    if (!v) return
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        if (!v.src) v.src = '/videos/logo-intro.mp4'
        v.play().catch(() => {})
      } else v.pause()
    }, { rootMargin: '200px 0px' })
    io.observe(v)
    return () => io.disconnect()
  }, [])

  return (
    <Link to="/" aria-label="Chezion Technologies home"
      className="glass-dark group relative block w-full max-w-sm overflow-hidden rounded-2xl p-1.5">
      <span className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-white/50 to-transparent" />
      <div className="relative aspect-[16/8] overflow-hidden rounded-xl bg-[#050807]">
        <video ref={ref} muted loop playsInline preload="none" poster="/videos/logo-intro-poster.webp"
          aria-label="Chezion Technologies & Services logo"
          className="absolute inset-0 h-full w-full scale-[1.32] object-cover transition-transform duration-700 group-hover:scale-[1.38]" />
        {/* glass sheen over the video */}
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.10] via-transparent to-transparent" />
        <span className="pointer-events-none absolute inset-0 rounded-xl ring-1 ring-inset ring-white/10" />
      </div>
    </Link>
  )
}

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-ink text-white/65">
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand via-brand-light to-brand-dark" />
      <div className="absolute -right-40 -top-40 h-96 w-96 rounded-full bg-brand/15 blur-[120px]" />
      <div className="absolute -left-24 top-16 h-72 w-72 rounded-full bg-brand/25 blur-[90px]" />
      <div className="absolute left-40 top-40 h-40 w-40 rounded-full bg-white/10 blur-[70px]" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-x-6 gap-y-10 px-6 pb-10 pt-14 sm:gap-12 sm:pb-12 sm:pt-20 lg:grid-cols-12">
        <div className="col-span-2 lg:col-span-4">
          <LogoVideo />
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
