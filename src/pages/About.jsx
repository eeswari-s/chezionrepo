import { motion } from 'framer-motion'
import { mission, services, values } from '../data/site'
import { Card, IconBadge, Photo, Reveal, SectionHeading } from '../components/ui'
import { CTA, PageHero, Stagger, item } from '../components/sections'
import TeamMessage from '../components/TeamMessage'

export default function About() {
  return (
    <>
      <PageHero crumb="About Us" eyebrow="Who We Are" title="Technology partners for" highlight="growing businesses" image="/images/team.jpg"
        sub="An emerging IT solutions and technology services company committed to helping businesses grow through innovative, reliable and technology-driven solutions." />

      {/* Story */}
      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-2">
          <Reveal className="relative">
            <Photo src="/images/consult.jpg" alt="Chezion team discussion" className="aspect-[4/4.2]" />
            <div className="absolute -bottom-6 -right-4 hidden max-w-xs rounded-xl bg-brand p-6 text-white shadow-xl sm:block">
              <p className="font-display text-lg font-bold">Every business is unique.</p>
              <p className="mt-1 text-sm text-white/85">So is every solution we build.</p>
            </div>
          </Reveal>
          <div>
            <SectionHeading center={false} className="mb-6" eyebrow="Our Story" title="Built to simplify," highlight="designed to scale" />
            <Reveal className="space-y-4 leading-relaxed text-body">
              <p>Chezion Technologies & Services Private Limited is an emerging IT solutions and technology services company committed to helping businesses grow through innovative, reliable, and technology-driven solutions.</p>
              <p>We specialize in software development, web and mobile application development, cloud computing, IT consulting, artificial intelligence (AI), and business process automation. Our goal is to deliver customized technology solutions that simplify business operations, improve efficiency, and create lasting value for our clients.</p>
              <p>At Chezion, we believe every business has unique requirements. We focus on understanding our clients' objectives and delivering solutions tailored to their specific needs. From developing modern digital platforms and scalable software applications to implementing cloud-based solutions and intelligent automation, we aim to make technology work smarter for businesses.</p>
              <p>Driven by innovation, quality, and customer satisfaction, Chezion Technologies strives to build long-term partnerships and empower businesses to embrace digital transformation with confidence.</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-canvas px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Purpose" title="Our mission &" highlight="vision" />
          <Stagger className="grid gap-7 md:grid-cols-2">
            {[mission.mission, mission.vision].map(m => (
              <motion.div key={m.title} variants={item}>
                <Card className="h-full p-10">
                  <IconBadge icon={m.icon} size="lg" />
                  <h3 className="mt-6 text-2xl font-bold">{m.title}</h3>
                  <p className="mt-3 leading-relaxed text-body">{m.text}</p>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* What we do */}
      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Expertise" title="What we" highlight="specialise in" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map(s => (
              <motion.div key={s.id} variants={item}>
                <Card className="flex h-full items-center gap-4 p-6">
                  <IconBadge icon={s.icon} />
                  <div>
                    <h3 className="font-bold">{s.title}</h3>
                    <p className="mt-1 text-sm text-body">{s.short}</p>
                  </div>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Values */}
      <section className="bg-ink px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading light eyebrow="Core Values" title="What drives" highlight="everything we do" />
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map(v => (
              <motion.div key={v.title} variants={item}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-7 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand">
                <span className="mx-auto grid h-14 w-14 place-items-center rounded-xl bg-brand text-white"><v.icon className="h-6 w-6" /></span>
                <h3 className="mt-5 text-lg font-bold !text-white">{v.title}</h3>
                <p className="mt-2 text-sm text-white/65">{v.desc}</p>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <TeamMessage />

      <CTA />
    </>
  )
}
