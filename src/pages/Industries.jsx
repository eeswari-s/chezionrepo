import { motion } from 'framer-motion'
import { industries } from '../data/site'
import { Card, IconBadge, Photo, Reveal, SectionHeading } from '../components/ui'
import { CTA, PageHero, Stagger, item } from '../components/sections'

export default function Industries() {
  return (
    <>
      <PageHero crumb="Industries" eyebrow="Industries We Serve" title="Solutions shaped for" highlight="your industry" image="/images/network.jpg"
        sub="Each industry works differently. Our solutions are built around the real challenges of your domain." />

      <section className="bg-canvas px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Sectors" title="Industries we" highlight="work with" />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {industries.map(ind => (
              <motion.div key={ind.title} variants={item}>
                <Card className="h-full p-7">
                  <IconBadge icon={ind.icon} />
                  <h3 className="mt-5 text-lg font-bold">{ind.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{ind.desc}</p>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <SectionHeading center={false} className="mb-8" eyebrow="Our Approach" title="Industry knowledge meets" highlight="modern technology" />
            <div className="space-y-5">
              {[
                ['Understand', 'We learn how your industry operates: regulations, customers, workflows and pain points.'],
                ['Customise', 'We adapt proven technology to your exact processes instead of forcing generic software.'],
                ['Scale', 'Solutions are built to grow with your business, users and data over time.'],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.08}>
                  <div className="group flex gap-5 rounded-xl border border-line p-6 transition-all duration-300 hover:border-brand hover:shadow-lg">
                    <span className="grid h-12 w-12 shrink-0 place-items-center rounded-lg bg-ink font-display font-bold text-white transition-colors duration-300 group-hover:bg-brand">0{i + 1}</span>
                    <div><h3 className="text-lg font-bold">{t}</h3><p className="mt-1 text-sm leading-relaxed text-body">{d}</p></div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <Reveal><Photo src="/images/meeting.jpg" alt="Team collaborating" className="aspect-[4/4.5]" /></Reveal>
        </div>
      </section>

      <CTA title="Your industry," highlight="our expertise" />
    </>
  )
}
