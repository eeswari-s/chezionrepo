import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import { CheckCircle2 } from 'lucide-react'
import { services, servicesIntro } from '../data/site'
import { Button, IconBadge, Reveal, SectionHeading } from '../components/ui'
import { CTA, PageHero, Stagger, item } from '../components/sections'

export default function Services() {
  const { hash } = useLocation()
  useEffect(() => {
    if (!hash) return
    const t = setTimeout(() => document.querySelector(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }), 400)
    return () => clearTimeout(t)
  }, [hash])

  const go = id => e => { e.preventDefault(); document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }) }

  return (
    <>
      <PageHero crumb="Services" eyebrow="Our Services" title="IT services that keep your business" highlight="running" image="/images/network.jpg" sub={servicesIntro} />

      {/* Overview: quick links to each service */}
      <section className="bg-canvas px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="What We Offer" title="Complete IT solutions" highlight="under one roof" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => (
              <motion.a key={s.id} variants={item} href={`#${s.id}`} onClick={go(s.id)}
                className="card card-hover group flex items-center gap-4 rounded-xl p-5">
                <IconBadge icon={s.icon} />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-brand">0{i + 1}</p>
                  <h3 className="font-bold leading-snug transition-colors duration-300 group-hover:text-brand">{s.title}</h3>
                </div>
              </motion.a>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Service details */}
      <section className="bg-white px-6 py-12">
        <div className="mx-auto max-w-7xl divide-y divide-line">
          {services.map((s, i) => {
            const flip = i % 2 === 1
            return (
              <div key={s.id} id={s.id} className="grid scroll-mt-32 items-center gap-10 py-16 lg:grid-cols-2 lg:gap-16">
                <Reveal className={flip ? 'lg:order-2' : ''}>
                  <div className="group overflow-hidden rounded-xl border border-line shadow-xl shadow-ink/10">
                    <img src={s.banner} alt={s.title} loading="lazy" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
                  </div>
                  <div className="mt-5 grid grid-cols-[96px_1fr] items-center gap-4 rounded-xl bg-canvas p-3">
                    <img src={s.image} alt="" loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                    <p className="text-sm leading-relaxed text-body">{s.short}</p>
                  </div>
                </Reveal>

                <Reveal>
                  <div className="flex items-center gap-4">
                    <IconBadge icon={s.icon} />
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand">Service 0{i + 1}</p>
                      <h2 className="mt-1 text-2xl font-bold sm:text-3xl">{s.title}</h2>
                    </div>
                  </div>
                  <p className="mt-5 leading-relaxed text-body">{s.desc}</p>
                  <ul className="mt-6 space-y-2.5">
                    {s.points.map(p => (
                      <li key={p} className="flex items-start gap-3 rounded-lg border border-transparent px-3 py-2 text-[0.95rem] text-ink transition-all duration-300 hover:border-line hover:bg-canvas hover:pl-4">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-7"><Button to="/contact">Enquire Now</Button></div>
                </Reveal>
              </div>
            )
          })}
        </div>
      </section>

      <CTA title="Need help with your" highlight="IT infrastructure?" sub="Talk to us. We will understand your requirements and recommend the right solution." />
    </>
  )
}
