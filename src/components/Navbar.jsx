import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronDown, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import { company, nav, services } from '../data/site'
import { Button, Logo, LinkedInIcon, ease } from './ui'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [drop, setDrop] = useState(false)
  const [mobileSvc, setMobileSvc] = useState(false)
  const { pathname } = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  useEffect(() => { setOpen(false); setDrop(false) }, [pathname])
  useEffect(() => { document.body.style.overflow = open ? 'hidden' : '' }, [open])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* Top bar */}
      <div className={`hidden overflow-hidden bg-ink text-white/75 transition-all duration-500 lg:block ${scrolled ? 'max-h-0' : 'max-h-12'}`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2.5 text-xs">
          <div className="flex items-center gap-7">
            <a href={`tel:${company.phones[0].replace(/\s/g, '')}`} className="flex items-center gap-2 transition hover:text-white"><Phone className="h-3.5 w-3.5 text-brand-light" />{company.phones[0]}</a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-2 transition hover:text-white"><Mail className="h-3.5 w-3.5 text-brand-light" />{company.email}</a>
            <span className="flex items-center gap-2"><MapPin className="h-3.5 w-3.5 text-brand-light" />Chennai, Tamil Nadu</span>
          </div>
          <a href={company.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-white"><LinkedInIcon className="h-3.5 w-3.5" /> Follow us</a>
        </div>
      </div>

      {/* Main nav */}
      <nav className={`transition-all duration-500 ${scrolled ? 'glass !border-x-0 !border-t-0 !rounded-none' : 'bg-white/90 backdrop-blur-md'} border-b border-line`}>
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3.5">
          <Logo />

          <ul className="hidden items-center gap-0.5 xl:flex">
            {nav.map(item => (
              <li key={item.to} className="relative" onMouseEnter={() => item.children && setDrop(true)} onMouseLeave={() => setDrop(false)}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) => `group relative flex items-center gap-1 px-3.5 py-2 text-[0.9rem] font-semibold transition-colors ${isActive ? 'text-brand' : 'text-ink/80 hover:text-brand'}`}
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      {item.children && <ChevronDown className={`h-4 w-4 transition-transform ${drop ? 'rotate-180' : ''}`} />}
                      <span className={`absolute inset-x-3.5 -bottom-0.5 h-0.5 origin-left rounded bg-brand transition-transform duration-300 ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`} />
                    </>
                  )}
                </NavLink>
                <AnimatePresence>
                  {item.children && drop && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.25, ease }}
                      className="absolute left-1/2 top-full w-[38rem] -translate-x-1/2 pt-4"
                    >
                      <div className="card grid grid-cols-2 gap-1 rounded-2xl p-3 !shadow-2xl">
                        {services.map(s => (
                          <Link key={s.id} to={`/services#${s.id}`} className="group/i flex items-start gap-3 rounded-xl p-3 transition hover:bg-canvas">
                            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-soft text-brand transition group-hover/i:bg-brand group-hover/i:text-white">
                              <s.icon className="h-5 w-5" strokeWidth={1.8} />
                            </span>
                            <span>
                              <span className="block text-sm font-semibold text-ink">{s.title}</span>
                              <span className="mt-0.5 block text-xs leading-snug text-muted">{s.short}</span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>

          <div className="hidden xl:block">
            <Button to="/contact" className="!px-6 !py-3">Get a Quote</Button>
          </div>

          <button onClick={() => setOpen(true)} className="grid h-11 w-11 place-items-center rounded-xl border border-line bg-white text-ink xl:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)} className="fixed inset-0 z-50 bg-ink/40 backdrop-blur-sm xl:hidden" />
            <motion.aside
              initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease }}
              className="fixed inset-y-0 right-0 z-50 flex w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-6 shadow-2xl xl:hidden"
            >
              <div className="mb-8 flex items-center justify-between">
                <Logo />
                <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-xl border border-line" aria-label="Close menu"><X className="h-5 w-5" /></button>
              </div>
              <ul className="divide-y divide-line">
                {nav.map((item, i) => (
                  <motion.li key={item.to} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 + i * 0.04, ease }}>
                    {item.children ? (
                      <>
                        <button onClick={() => setMobileSvc(v => !v)} className="flex w-full items-center justify-between py-3.5 font-display font-semibold text-ink">
                          {item.label}<ChevronDown className={`h-4 w-4 transition ${mobileSvc ? 'rotate-180' : ''}`} />
                        </button>
                        <AnimatePresence>
                          {mobileSvc && (
                            <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
                              <Link to="/services" className="block py-2 pl-4 text-sm font-semibold text-brand">All Services</Link>
                              {item.children.map(c => <Link key={c.to} to={c.to} className="block py-2 pl-4 text-sm text-body">{c.label}</Link>)}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    ) : (
                      <NavLink to={item.to} end={item.to === '/'} className={({ isActive }) => `block py-3.5 font-display font-semibold ${isActive ? 'text-brand' : 'text-ink'}`}>
                        {item.label}
                      </NavLink>
                    )}
                  </motion.li>
                ))}
              </ul>
              <Button to="/contact" className="mt-6 w-full">Get a Quote</Button>
              <div className="mt-auto space-y-3 pt-8 text-sm text-body">
                <a href={`tel:${company.phones[0].replace(/\s/g, '')}`} className="flex items-center gap-2"><Phone className="h-4 w-4 text-brand" />{company.phones[0]}</a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2"><Mail className="h-4 w-4 text-brand" />{company.email}</a>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
