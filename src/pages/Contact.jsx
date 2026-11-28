import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { AlertCircle, CheckCircle2, Loader2, Mail, MapPin, Navigation, Phone, Send } from 'lucide-react'
import { company, faqs, services } from '../data/site'
import { submitEnquiry } from '../lib/api'
import { FaqList } from './Faq'
import { Button, Card, LinkedInIcon, Reveal, SectionHeading } from '../components/ui'
import { PageHero, Stagger, item } from '../components/sections'

const inputCls = 'w-full rounded-lg border border-line bg-white px-4 py-3 text-sm text-ink placeholder-muted/70 outline-none transition-all duration-300 focus:border-brand focus:ring-4 focus:ring-brand/10'

function Field({ label, as = 'input', error, ...props }) {
  const C = as
  return (
    <label className="block">
      <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
      <C {...props} aria-invalid={!!error} className={`${inputCls} ${error ? '!border-brand' : ''}`} />
      {error && <span className="mt-1.5 block text-xs font-medium text-brand">{error}</span>}
    </label>
  )
}

function ContactForm() {
  const [state, setState] = useState('idle') // idle | sending | sent
  const [error, setError] = useState('')
  const [fieldErrors, setFieldErrors] = useState({})

  const submit = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    const payload = {
      name: f.name, email: f.email, message: f.message,
      ...(f.phone ? { phone: f.phone } : {}),
      ...(f.service ? { service: f.service } : {}),
      ...(f.website ? { website: f.website } : {}),
      page: window.location.pathname,
    }

    setState('sending'); setError(''); setFieldErrors({})
    try {
      await submitEnquiry(payload)
      form.reset()
      setState('sent')
    } catch (err) {
      setState('idle')
      setError(err.message)
      setFieldErrors(Object.fromEntries((err.errors || []).map(x => [x.field, x.message])))
    }
  }

  if (state === 'sent') {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-line bg-canvas p-10 text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-green-100 text-green-600"><CheckCircle2 className="h-8 w-8" /></span>
        <h3 className="mt-5 text-2xl font-bold">Thank you!</h3>
        <p className="mx-auto mt-2 max-w-md text-body">Your enquiry has been received. Our team will get back to you shortly.</p>
        <button onClick={() => setState('idle')} className="mt-6 text-sm font-semibold text-brand transition hover:text-brand-dark">Send another message</button>
      </motion.div>
    )
  }

  const sending = state === 'sending'
  return (
    <form onSubmit={submit} className="space-y-5" noValidate={false}>
      {/* Honeypot: hidden from people, bots fill it */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 opacity-0" />
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Full Name *" name="name" required maxLength={120} placeholder="Your name" error={fieldErrors.name} />
        <Field label="Email Address *" name="email" type="email" required maxLength={160} placeholder="you@company.com" error={fieldErrors.email} />
      </div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Phone Number" name="phone" type="tel" maxLength={30} placeholder="+91" error={fieldErrors.phone} />
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-ink">Service Required</span>
          <select name="service" defaultValue="" className={inputCls}>
            <option value="">Select a service</option>
            {services.map(s => <option key={s.id}>{s.title}</option>)}
            <option>Other</option>
          </select>
        </label>
      </div>
      <Field as="textarea" label="Message *" name="message" rows={5} required minLength={5} maxLength={5000} placeholder="Tell us about your requirement..." error={fieldErrors.message} />

      <AnimatePresence>
        {error && (
          <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
            className="flex items-start gap-2 rounded-lg border border-brand/30 bg-brand-soft px-4 py-3 text-sm text-brand-dark">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{error} You can also call us at {company.phones[0]}.</span>
          </motion.p>
        )}
      </AnimatePresence>

      <button disabled={sending} className="group inline-flex items-center gap-2 rounded-lg bg-brand px-8 py-3.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-brand-dark hover:shadow-[0_12px_30px_-10px_rgba(215,25,32,0.6)] disabled:cursor-not-allowed disabled:opacity-70">
        {sending
          ? <><Loader2 className="h-4 w-4 animate-spin" /> Sending...</>
          : <>Send Message <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" /></>}
      </button>
    </form>
  )
}

export default function Contact() {
  const cards = [
    { icon: MapPin, title: 'Registered Address', lines: [company.address], href: () => company.mapLink, external: true },
    { icon: Phone, title: 'Call Us', lines: company.phones, href: p => `tel:${p.replace(/\s/g, '')}` },
    { icon: Mail, title: 'Email Us', lines: [company.email], href: e => `mailto:${e}` },
  ]
  return (
    <>
      <PageHero crumb="Contact Us" eyebrow="Get In Touch" title="Let's talk about" highlight="your next project" image="/images/contact.jpg"
        sub="Have an idea or a challenge? Reach out and our team will get back to you shortly." />

      <section className="bg-canvas px-6 py-14 sm:py-20">
        <Stagger className="mx-auto grid max-w-7xl gap-6 md:grid-cols-3">
          {cards.map(c => (
            <motion.div key={c.title} variants={item}>
              <Card className="flex h-full gap-5 p-7">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-brand text-white transition-colors duration-300 group-hover:bg-ink">
                  <c.icon className="h-6 w-6" />
                </span>
                <div>
                  <h3 className="font-bold">{c.title}</h3>
                  <div className="mt-1.5 space-y-0.5 text-sm text-body">
                    {c.lines.map(l => c.href
                      ? <a key={l} href={c.href(l)} {...(c.external ? { target: '_blank', rel: 'noreferrer' } : {})} className="block transition hover:text-brand">{l}</a>
                      : <p key={l}>{l}</p>)}
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </Stagger>
      </section>

      <section className="bg-white px-6 py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-5">
          <Reveal className="lg:col-span-3">
            <SectionHeading center={false} className="mb-8" eyebrow="Send a Message" title="We'd love to" highlight="hear from you" />
            <ContactForm />
          </Reveal>
          <Reveal className="lg:col-span-2">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-line">
              <iframe
                title="Chezion Technologies location"
                src={`https://maps.google.com/maps?q=${encodeURIComponent(company.mapQuery)}&z=17&output=embed`}
                className="min-h-[360px] w-full flex-1"
                loading="lazy"
              />
              <div className="flex flex-col items-start gap-4 bg-ink p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-display font-bold text-white">Visit our office</p>
                  <p className="text-sm text-white/60">TNHB, Avadi, Chennai</p>
                </div>
                <div className="flex items-center gap-3">
                  <a href={company.mapLink} target="_blank" rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-white hover:text-brand">
                    <Navigation className="h-4 w-4" /> Get Directions
                  </a>
                  <a href={company.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="grid h-10 w-10 place-items-center rounded-lg border border-white/20 text-white transition-all duration-300 hover:border-white hover:bg-white hover:text-ink">
                    <LinkedInIcon className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="bg-canvas px-6 py-16 sm:py-24">
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="FAQ" title="Common" highlight="questions" />
          <Reveal>
            <FaqList items={faqs.filter(f => f.c === 'Getting Started' || f.q.startsWith('What services'))} />
            <div className="mt-10 text-center"><Button to="/faq" variant="outline">View All FAQs</Button></div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
