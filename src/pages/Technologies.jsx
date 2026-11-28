import { motion } from 'framer-motion'
import { Cloud, Code, Database, Network, Server, ShieldCheck } from 'lucide-react'
import { techGroups } from '../data/site'
import { Card, IconBadge, Photo, Reveal, SectionHeading } from '../components/ui'
import { CTA, PageHero, Stagger, item } from '../components/sections'

const icons = [Server, Network, ShieldCheck, Cloud, Code, Database]

export default function Technologies() {
  return (
    <>
      <PageHero crumb="Technologies" eyebrow="Our Tech Stack" title="Modern tools," highlight="proven results" image="/images/security.jpg"
        sub="We pick the right technology for each problem, using modern, reliable and widely supported tools that scale with you." />

      <section className="bg-canvas px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Expertise" title="Technologies we" highlight="work with" />
          <Stagger className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {techGroups.map((g, i) => (
              <motion.div key={g.title} variants={item}>
                <Card className="h-full p-8">
                  <div className="flex items-center gap-4">
                    <IconBadge icon={icons[i]} />
                    <h3 className="text-xl font-bold">{g.title}</h3>
                  </div>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {g.items.map(t => (
                      <span key={t} className="rounded-md border border-line bg-canvas px-3 py-1.5 text-sm text-body transition-colors duration-300 hover:border-brand hover:text-brand">{t}</span>
                    ))}
                  </div>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">
          <Reveal><Photo src="/images/laptop.jpg" alt="" className="aspect-[4/3.2]" /></Reveal>
          <div>
            <SectionHeading center={false} className="mb-8" eyebrow="How We Choose" title="Technology that fits" highlight="your business" />
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ['Scalability', 'Can it grow with your users and data?'],
                ['Security', 'Does it protect your business and customers?'],
                ['Cost Efficiency', 'Is it the best value for your budget long-term?'],
                ['Maintainability', 'Can it be supported and improved easily?'],
              ].map(([t, d], i) => (
                <Reveal key={t} delay={i * 0.06}>
                  <div className="h-full rounded-xl border border-line border-l-4 border-l-brand p-5 transition-shadow duration-300 hover:shadow-lg">
                    <h3 className="font-bold">{t}</h3>
                    <p className="mt-1 text-sm text-body">{d}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
