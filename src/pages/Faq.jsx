import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MessageCircleQuestionMark, Minus, Phone, Plus, Search } from 'lucide-react'
import { company, faqCategories, faqs } from '../data/site'
import { Button, Reveal, ease } from '../components/ui'
import { PageHero } from '../components/sections'

export function FaqList({ items, defaultOpen = 0 }) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <div className="space-y-3">
      {items.map((f, i) => (
        <div key={f.q} className={`overflow-hidden rounded-xl border bg-white transition-all duration-300 ${open === i ? 'border-brand shadow-lg shadow-brand/5' : 'border-line hover:border-ink/20'}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display font-semibold text-ink">
            {f.q}
            <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full transition-colors duration-300 ${open === i ? 'bg-brand text-white' : 'bg-canvas text-ink'}`}>
              {open === i ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
            </span>
          </button>
          <AnimatePresence initial={false}>
            {open === i && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease }}>
                <p className="px-6 pb-6 leading-relaxed text-body">{f.a}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export default function Faq() {
  const [cat, setCat] = useState('All')
  const [query, setQuery] = useState('')

  const list = useMemo(() => {
    const q = query.trim().toLowerCase()
    return faqs.filter(f => (cat === 'All' || f.c === cat) && (!q || `${f.q} ${f.a}`.toLowerCase().includes(q)))
  }, [cat, query])

  return (
    <>
      <PageHero crumb="FAQ" eyebrow="Help Center" title="Frequently asked" highlight="questions" image="/images/contact.jpg"
        sub="Answers to common questions about our services, support and how to get started with Chezion." />

      <section className="bg-canvas px-6 py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr_340px]">
          <div>
            {/* Search + categories */}
            <Reveal>
              <div className="relative">
                <Search className="absolute left-5 top-1/2 h-5 w-5 -translate-y-1/2 text-muted" />
                <input value={query} onChange={e => setQuery(e.target.value)} placeholder="Search questions..."
                  className="w-full rounded-xl border border-line bg-white py-4 pl-14 pr-5 text-ink outline-none transition-all duration-300 placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10" />
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {['All', ...faqCategories].map(c => (
                  <button key={c} onClick={() => setCat(c)}
                    className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${cat === c ? 'bg-brand text-white' : 'bg-white text-body ring-1 ring-line hover:text-brand hover:ring-brand'}`}>
                    {c}
                  </button>
                ))}
              </div>
            </Reveal>

            <div className="mt-8">
              <AnimatePresence mode="wait">
                <motion.div key={cat + query} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.25 }}>
                  {list.length
                    ? <FaqList items={list} />
                    : <p className="rounded-xl border border-dashed border-line bg-white p-10 text-center text-body">No questions match your search. Try another keyword or contact us directly.</p>}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl bg-ink p-8 text-white">
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-brand"><MessageCircleQuestionMark className="h-7 w-7" /></span>
              <h3 className="mt-5 text-xl font-bold !text-white">Still have questions?</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/70">Can't find the answer you're looking for? Our team is happy to help.</p>
              <div className="mt-5 space-y-2.5 text-sm">
                {company.phones.map(p => (
                  <a key={p} href={`tel:${p.replace(/\s/g, '')}`} className="flex items-center gap-2 text-white/85 transition hover:text-white"><Phone className="h-4 w-4 text-brand-light" />{p}</a>
                ))}
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-white/85 transition hover:text-white"><Mail className="h-4 w-4 text-brand-light" />{company.email}</a>
              </div>
              <Button to="/contact" className="mt-6 w-full">Contact Us</Button>
            </div>
            <div className="overflow-hidden rounded-2xl border border-line bg-white">
              <img src="/images/banners/it-infrastructure.png" alt="IT Infrastructure & Technical Support" className="block w-full" />
              <p className="p-5 text-sm leading-relaxed text-body">Reliable IT support when you need it, from helpdesk to full infrastructure management.</p>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
