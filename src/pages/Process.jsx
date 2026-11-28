import { motion } from 'framer-motion'
import { processSteps } from '../data/site'
import { Card, IconBadge, Reveal, SectionHeading } from '../components/ui'
import { CTA, PageHero, Stagger, item } from '../components/sections'

export default function Process() {
  return (
    <>
      <PageHero crumb="Our Process" eyebrow="How We Work" title="From idea to impact," highlight="step by step" image="/images/consult.jpg"
        sub="A transparent, collaborative process that keeps you informed and in control from the first conversation to long after launch." />

      <section className="bg-canvas px-6 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <div className="group overflow-hidden rounded-xl border border-line shadow-xl shadow-ink/10">
              <img src="/images/banners/it-consulting.png" alt="IT consulting and advisory" className="block h-auto w-full transition-transform duration-700 group-hover:scale-[1.03]" />
            </div>
          </Reveal>
          <div>
            <SectionHeading center={false} className="mb-5" eyebrow="Consulting First" title="Strategic guidance for" highlight="your IT journey" />
            <Reveal>
              <p className="leading-relaxed text-body">
                Every engagement starts with understanding your business. We assess your current systems, identify gaps and recommend the right mix of infrastructure, security, cloud and software, so every step is planned before anything is built or installed.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-5xl">
          <SectionHeading eyebrow="Our Process" title="Six steps to" highlight="successful delivery" />
          <div className="relative">
            <div className="absolute bottom-6 left-6 top-6 w-0.5 bg-line" />
            <div className="space-y-6">
              {processSteps.map((p, i) => (
                <Reveal key={p.title} delay={i * 0.04}>
                  <div className="group relative flex gap-6">
                    <span className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full border-4 border-white bg-ink font-display text-sm font-bold text-white shadow transition-colors duration-300 group-hover:bg-brand">
                      0{i + 1}
                    </span>
                    <div className="card card-hover flex flex-1 items-start gap-5 rounded-xl p-6">
                      <IconBadge icon={p.icon} />
                      <div>
                        <h3 className="text-xl font-bold">{p.title}</h3>
                        <p className="mt-1.5 leading-relaxed text-body">{p.desc}</p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="bg-canvas px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHeading eyebrow="Engagement Models" title="Flexible ways to" highlight="work together" />
          <Stagger className="grid gap-7 md:grid-cols-3">
            {[
              ['Fixed Scope', 'Clearly defined requirements, timeline and cost. Ideal for websites, MVPs and well-scoped projects.'],
              ['Dedicated Team', 'A focused team that works as an extension of yours for long-running products.'],
              ['Time & Material', 'Flexible engagement for evolving requirements and ongoing improvements.'],
            ].map(([t, d], i) => (
              <motion.div key={t} variants={item}>
                <Card className="h-full p-8">
                  <span className="font-display text-5xl font-extrabold text-line transition-colors duration-500 group-hover:text-brand/25">0{i + 1}</span>
                  <h3 className="mt-3 text-xl font-bold">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{d}</p>
                </Card>
              </motion.div>
            ))}
          </Stagger>
        </div>
      </section>

      <CTA title="Ready to take" highlight="the first step?" />
    </>
  )
}
