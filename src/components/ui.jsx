import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export const ease = [0.22, 1, 0.36, 1]

/* Subtle fade-up transition when a block enters the viewport */
export function Reveal({ children, delay = 0, className = '' }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay, ease }}
    >
      {children}
    </motion.div>
  )
}

/* Image with smooth hover zoom */
export function Photo({ src, alt, className = '', rounded = 'rounded-2xl' }) {
  return (
    <div className={`group/photo overflow-hidden ${rounded} ${className}`}>
      <img src={src} alt={alt} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105" />
    </div>
  )
}

export function Eyebrow({ children, light = false }) {
  return (
    <span className={`inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.2em] ${light ? 'text-white/85' : 'text-brand'}`}>
      <span className={`h-0.5 w-8 ${light ? 'bg-white/70' : 'bg-brand'}`} />
      {children}
    </span>
  )
}

export function SectionHeading({ eyebrow, title, highlight, sub, center = true, light = false, className = 'mb-10 sm:mb-14' }) {
  return (
    <Reveal className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow light={light}>{eyebrow}</Eyebrow>}
      <h2 className={`mt-4 text-3xl font-bold leading-[1.2] sm:text-4xl ${light ? '!text-white' : ''}`}>
        {title} {highlight && <span className={light ? 'text-white/70' : 'text-brand'}>{highlight}</span>}
      </h2>
      {sub && <p className={`mt-5 text-base leading-relaxed sm:text-lg ${light ? 'text-white/70' : 'text-body'}`}>{sub}</p>}
    </Reveal>
  )
}

/* White card: lifts on hover, red accent line slides in */
export function Card({ children, className = '', hover = true }) {
  return (
    <div className={`card group relative overflow-hidden rounded-2xl ${hover ? 'card-hover' : ''} ${className}`}>
      {hover && <span className="absolute inset-x-0 top-0 h-[3px] origin-left scale-x-0 bg-brand transition-transform duration-500 group-hover:scale-x-100" />}
      {children}
    </div>
  )
}

export function Button({ to, href, children, variant = 'primary', className = '', arrow = true, ...rest }) {
  const styles = {
    primary: 'bg-brand text-white hover:bg-brand-dark hover:shadow-[0_12px_30px_-10px_rgba(215,25,32,0.6)]',
    dark: 'bg-ink text-white hover:bg-black',
    outline: 'border border-ink/15 bg-white text-ink hover:border-brand hover:text-brand',
    white: 'bg-white text-ink hover:bg-ink hover:text-white',
    ghostLight: 'border border-white/50 text-white hover:bg-white hover:text-ink',
  }[variant]
  const cls = `group inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-6 py-3.5 text-sm sm:px-7 font-semibold transition-all duration-300 ${styles} ${className}`
  const inner = (
    <>
      {children}
      {arrow && <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{inner}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{inner}</a>
  return <button className={cls} {...rest}>{inner}</button>
}

export function IconBadge({ icon: Icon, className = '', size = 'md' }) {
  const s = size === 'lg' ? 'h-16 w-16 rounded-2xl' : 'h-13 w-13 rounded-xl'
  return (
    <div className={`grid shrink-0 place-items-center bg-brand-soft text-brand transition-all duration-500 group-hover:bg-brand group-hover:text-white ${s} ${className}`}>
      <Icon className={size === 'lg' ? 'h-7 w-7' : 'h-6 w-6'} strokeWidth={1.8} />
    </div>
  )
}

/* Company "C" mark (transparent background) */
export function LogoMark({ className = 'h-10 w-10' }) {
  return <img src="/logo-mark-clear.webp" alt="" width="40" height="40" className={`object-contain ${className}`} />
}

/* The "I" of CHEZION with the brand's slanted red tile sitting on top of it (like the logo artwork) */
export function BrandI() {
  return (
    <span className="relative inline-block">
      I
      <span aria-hidden="true"
        className="absolute bottom-[93%] left-1/2 h-[0.2em] w-[0.44em] -translate-x-[30%] -skew-x-[28deg] rounded-[1px] bg-gradient-to-b from-[#ff5a60] via-brand to-brand-dark shadow-[0_1px_2px_rgba(163,17,26,0.45)]" />
    </span>
  )
}

export function Logo({ light = false, size = 'md', className = '' }) {
  const lg = size === 'lg'
  if (!light) {
    /* Full official logo artwork; a glossy light sweep runs across the logo pixels only (masked by the logo itself) */
    return (
      <Link to="/" className={`relative block shrink-0 ${className}`} aria-label="Chezion Technologies & Services Pvt Ltd home">
        <motion.img
          src="/logo-full.webp" alt="Chezion Technologies & Services Pvt Ltd" width="720" height="229"
          initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, ease }}
          className="block h-12 w-auto sm:h-14"
        />
        <span aria-hidden="true" className="logo-sweep pointer-events-none absolute inset-0" />
      </Link>
    )
  }
  return (
    <Link to="/" className={`flex items-center ${lg ? 'gap-4' : 'gap-2.5'} ${className}`} aria-label="Chezion Technologies home">
      <LogoMark className={`shrink-0 ${lg ? 'h-16 w-16 sm:h-[4.5rem] sm:w-[4.5rem]' : 'h-11 w-11'} ${light ? '[filter:drop-shadow(0_0_1px_rgba(255,255,255,0.85))_drop-shadow(0_0_14px_rgba(255,255,255,0.18))]' : ''}`} />
      <span className="leading-none">
        {light ? (
          <span className={`block font-display font-extrabold tracking-wide text-white ${lg ? 'text-[2rem] sm:text-[2.25rem]' : 'text-[1.45rem]'}`}>
            CHEZ<BrandI />ON
          </span>
        ) : (
          /* Glossy chrome letters: settle in on load, then a light sweep passes across */
          <motion.span
            initial={{ opacity: 0, letterSpacing: '0.35em', filter: 'blur(6px)' }}
            animate={{ opacity: 1, letterSpacing: '0.025em', filter: 'blur(0px)' }}
            transition={{ duration: 1.1, ease }}
            className="block font-display text-[1.45rem] font-extrabold"
          >
            <span className="logo-gloss">CHEZ<BrandI />ON</span>
          </motion.span>
        )}
        <span className={`block font-semibold uppercase tracking-[0.2em] ${lg ? 'mt-1.5 text-[0.68rem]' : 'mt-1 text-[0.55rem]'} ${light ? 'text-white/60' : 'text-muted'}`}>Technologies & Services</span>
      </span>
    </Link>
  )
}

export function LinkedInIcon({ className = 'h-4 w-4' }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
    </svg>
  )
}
