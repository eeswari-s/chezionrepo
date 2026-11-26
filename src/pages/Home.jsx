import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, CheckCircle2, Quote } from 'lucide-react'
import { company, industries, processSteps, services, servicesIntro, whyUs } from '../data/site'
import { Button, Card, Eyebrow, IconBadge, LinkedInIcon, Photo, Reveal, SectionHeading, ease } from '../components/ui'
import { CTA, Stagger, TechStrip, item } from '../components/sections'
import { posts } from '../data/blog'
import { PostCard } from './Blog'

function Hero() {
  return (
    <section className="relative overflow-hidden bg-canvas pb-20 pt-36 lg:pb-28 lg:pt-48">
      <div className="absolute inset-0 bg-dots opacity-60 [mask-image:linear-gradient(to_bottom,black,transparent)]" />
      <div className="absolute right-0 top-0 hidden h-full w-[42%] bg-white lg:block" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 lg:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease }}>
          <Eyebrow>IT Solutions & Technology Services</Eyebrow>
          <h1 className="mt-6 text-4xl font-extrabold leading-[1.12] sm:text-5xl xl:text-[3.6rem]">
            Smart Technology Solutions for <span className="text-brand">Growing Businesses</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-body">
            Chezion Technologies delivers innovative, reliable and customised technology solutions that simplify operations, improve efficiency and create lasting value.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button to="/contact">Get Started</Button>
            <Button to="/services" variant="outline">Explore Services</Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-line pt-7 text-sm font-medium text-ink">
            {['Custom Solutions', 'Quality Delivery', 'Long-term Support'].map(t => (
              <span key={t} className="flex items-center gap-2"><CheckCircle2 className="h-5 w-5 text-brand" />{t}</span>
            ))}
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.15, ease }} className="relative">
          <Photo src="/images/hero.jpg" alt="Team working on software projects" className="aspect-[4/3.4] shadow-2xl shadow-ink/20" />
          <div className="absolute -bottom-8 -left-6 hidden w-56 sm:block">
            <Photo src="/images/team.jpg" alt="Developers at work" className="aspect-[4/3] border-[6px] border-white shadow-xl" />
          </div>
          <div className="glass absolute -right-4 top-8 hidden rounded-xl px-5 py-4 sm:block">
            <p className="font-display text-sm font-bold text-ink">End-to-end IT Services</p>
            <p className="mt-0.5 text-xs text-muted">Servers · Network · Security · Cloud</p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

function ServiceHighlights() {
  return (
    <section className="relative z-10 -mt-10 px-6">
      <Stagger className="mx-auto grid max-w-7xl overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 md:grid-cols-3">
        {services.slice(0, 3).map((s, i) => (
          <motion.div key={s.id} variants={item}>
            <Link to={`/services#${s.id}`} className={`group flex h-full items-start gap-4 p-7 transition-colors duration-300 hover:bg-brand ${i ? 'border-t border-line md:border-l md:border-t-0' : ''}`}>
              <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-brand-soft text-brand transition-colors duration-300 group-hover:bg-white/15 group-hover:text-white">
                <s.icon className="h-6 w-6" strokeWidth={1.8} />
              </span>
              <span>
                <span className="block font-display text-lg font-bold text-ink transition-colors duration-300 group-hover:text-white">{s.title}</span>
                <span className="mt-1 block text-sm text-body transition-colors duration-300 group-hover:text-white/85">{s.short}</span>
              </span>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </section>
  )
}

function AboutPreview() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
        <Reveal className="relative">
          <div className="group overflow-hidden rounded-xl border border-line shadow-xl shadow-ink/10">
            <img src="/images/banners/trusted-partner.png" alt="Your trusted IT partner" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-4">
            <Photo src="/images/consult.jpg" alt="Consulting session" className="aspect-[4/3]" rounded="rounded-xl" />
            <div className="flex flex-col justify-end rounded-xl bg-brand p-6 text-white">
              <p className="font-display text-lg font-bold leading-snug">Making technology work smarter</p>
              <p className="mt-1.5 text-sm text-white/80">for businesses of every size</p>
            </div>
          </div>
        </Reveal>
        <div>
          <SectionHeading center={false} className="mb-6" eyebrow="About Chezion" title="Your trusted partner for" highlight="digital transformation" />
          <Reveal>
            <p className="leading-relaxed text-body">
              Chezion Technologies & Services Private Limited is an emerging IT solutions and technology services company committed to helping businesses grow through innovative, reliable, and technology-driven solutions.
            </p>
            <p className="mt-4 leading-relaxed text-body">
              We believe every business has unique requirements. We focus on understanding our clients' objectives and delivering solutions tailored to their specific needs.
            </p>
            <ul className="mt-7 grid gap-3 sm:grid-cols-2">
              {['Server Support', 'Networking Solutions', 'IT Infrastructure', 'Cybersecurity', 'Cloud & Data Center', 'Software Solutions'].map(t => (
                <li key={t} className="flex items-center gap-2.5 text-sm font-medium text-ink"><CheckCircle2 className="h-5 w-5 shrink-0 text-brand" />{t}</li>
              ))}
            </ul>
            <div className="mt-9"><Button to="/about" variant="dark">More About Us</Button></div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

function ServicesGrid() {
  return (
    <section className="bg-canvas px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="Our Services" title="IT services that" highlight="drive results" sub={servicesIntro} />
        <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(s => (
            <motion.div key={s.id} variants={item}>
              <Link to={`/services#${s.id}`} className="block h-full">
                <Card className="h-full">
                  <div className="relative h-48 overflow-hidden">
                    <img src={s.image} alt={s.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-ink/10 transition-colors duration-500 group-hover:bg-ink/30" />
                  </div>
                  <div className="relative px-7 pb-7">
                    <IconBadge icon={s.icon} className="-mt-7 border-4 border-white !bg-white shadow-md group-hover:!bg-brand" />
                    <h3 className="mt-4 text-xl font-bold transition-colors duration-300 group-hover:text-brand">{s.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-body">{s.short}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-ink transition-colors group-hover:text-brand">
                      Read more <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function WhyUs() {
  return (
    <section className="relative overflow-hidden bg-ink px-6 py-24">
      <div className="absolute inset-y-0 left-0 hidden w-[45%] lg:block">
        <img src="/images/office.jpg" alt="" className="h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-r from-transparent to-ink" />
      </div>
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
        <div className="hidden lg:block" />
        <div>
          <SectionHeading light center={false} className="mb-10" eyebrow="Why Choose Us" title="Why businesses choose" highlight="Chezion" sub="Driven by innovation, quality and customer satisfaction, we build long-term partnerships and help businesses embrace digital transformation with confidence." />
          <Stagger className="grid gap-5 sm:grid-cols-2">
            {whyUs.map(w => (
              <motion.div key={w.title} variants={item}
                className="group rounded-xl border border-white/10 bg-white/[0.04] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-brand hover:bg-white/[0.07]">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand text-white"><w.icon className="h-5 w-5" /></span>
                <h3 className="mt-4 text-lg font-bold !text-white">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/65">{w.desc}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  )
}

function ProcessPreview() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="How We Work" title="A simple, transparent" highlight="process" />
        <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {processSteps.map((p, i) => (
            <motion.div key={p.title} variants={item}>
              <Card className="h-full p-7">
                <div className="flex items-center justify-between">
                  <IconBadge icon={p.icon} />
                  <span className="font-display text-4xl font-extrabold text-line transition-colors duration-500 group-hover:text-brand/20">0{i + 1}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{p.desc}</p>
              </Card>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function IndustriesPreview() {
  return (
    <section className="bg-canvas px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading center={false} className="" eyebrow="Industries" title="Solutions for" highlight="every industry" />
          <Reveal><Button to="/industries" variant="outline">View All Industries</Button></Reveal>
        </div>
        <Stagger className="grid grid-cols-2 gap-5 md:grid-cols-4">
          {industries.map(ind => (
            <motion.div key={ind.title} variants={item}>
              <Card className="h-full p-6">
                <IconBadge icon={ind.icon} />
                <h3 className="mt-4 font-bold">{ind.title}</h3>
                <p className="mt-1.5 hidden text-sm leading-relaxed text-body sm:block">{ind.desc}</p>
              </Card>
            </motion.div>
          ))}
        </Stagger>
      </div>
    </section>
  )
}

function Technologies() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <SectionHeading eyebrow="Technologies" title="Built with modern," highlight="proven tools" />
        <Reveal><TechStrip /></Reveal>
      </div>
    </section>
  )
}

function BlogPreview() {
  return (
    <section className="bg-white px-6 py-24">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <SectionHeading center={false} className="" eyebrow="Latest Insights" title="From our" highlight="blog" />
          <Reveal><Button to="/blog" variant="outline">View All Articles</Button></Reveal>
        </div>
        <Stagger className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {posts.slice(0, 3).map(p => <motion.div key={p.slug} variants={item}><PostCard post={p} /></motion.div>)}
        </Stagger>
      </div>
    </section>
  )
}

function FounderMessage() {
  return (
    <section className="bg-canvas px-6 py-24">
      <Reveal className="mx-auto max-w-6xl">
        <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 md:grid-cols-[320px_1fr]">
          <div className="relative grid min-h-[260px] place-items-center bg-ink">
            <img src="/images/team.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
            <div className="relative grid h-36 w-36 place-items-center rounded-full border-4 border-white/20 bg-brand font-display text-4xl font-bold text-white">KB</div>
          </div>
          <div className="p-8 sm:p-12">
            <Eyebrow>Founder's Message</Eyebrow>
            <Quote className="mt-6 h-10 w-10 text-brand/25" />
            <p className="mt-3 font-display text-xl font-medium leading-relaxed text-ink">
              At Chezion, we believe technology should simplify business, not complicate it. Our commitment is to understand every client deeply and deliver solutions that create real, lasting value.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
              <div>
                <p className="font-display text-lg font-bold text-ink">{company.founder.name}</p>
                <p className="text-sm text-muted">{company.founder.role}</p>
              </div>
              <a href={company.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand">
                <LinkedInIcon /> LinkedIn
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}

export default function Home() {
  return (
    <>
      <Hero />
      <ServiceHighlights />
      <AboutPreview />
      <ServicesGrid />
      <WhyUs />
      <ProcessPreview />
      <IndustriesPreview />
      <Technologies />
      <FounderMessage />
      <BlogPreview />
      <CTA />
    </>
  )
}
