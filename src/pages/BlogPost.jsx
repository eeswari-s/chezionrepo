import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, CheckCircle2, ChevronRight, Clock, Mail, Phone } from 'lucide-react'
import { formatDate, posts } from '../data/blog'
import { company, services } from '../data/site'
import { Button, LogoMark, Reveal, ease } from '../components/ui'
import { CTA } from '../components/sections'
import { PostCard } from './Blog'
import { NotFound } from './Legal'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find(p => p.slug === slug)
  if (!post) return <NotFound />
  const related = posts.filter(p => p.slug !== slug).slice(0, 3)

  return (
    <>
      {/* Header */}
      <section className="relative overflow-hidden bg-ink pb-12 pt-32 sm:pb-16 sm:pt-48">
        <img src={post.image} alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/80 to-ink/50" />
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease }} className="relative mx-auto max-w-4xl px-6">
          <nav className="flex flex-wrap items-center gap-2 text-sm text-white/70">
            <Link to="/" className="transition hover:text-white">Home</Link><ChevronRight className="h-3.5 w-3.5" />
            <Link to="/blog" className="transition hover:text-white">Blog</Link><ChevronRight className="h-3.5 w-3.5" />
            <span className="text-white">{post.category}</span>
          </nav>
          <span className="mt-6 inline-block rounded-md bg-brand px-3 py-1 text-xs font-semibold text-white">{post.category}</span>
          <h1 className="mt-4 text-3xl font-bold leading-tight !text-white sm:text-5xl">{post.title}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-white/75">
            <span className="flex items-center gap-2"><LogoMark className="h-6 w-6 rounded bg-white p-0.5" />Chezion Team</span>
            <span className="flex items-center gap-1.5"><Calendar className="h-4 w-4" />{formatDate(post.date)}</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4" />{post.readTime}</span>
          </div>
        </motion.div>
      </section>

      {/* Body + sidebar */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_340px]">
          <Reveal>
            <article className="mx-auto max-w-3xl">
              <img src={post.image} alt={post.title} className="mb-10 aspect-[16/8] w-full rounded-2xl object-cover" />
              <p className="border-l-4 border-brand pl-5 text-lg font-medium leading-relaxed text-ink">{post.excerpt}</p>
              <div className="mt-8 space-y-5">
                {post.body.map((b, i) =>
                  b.h ? <h2 key={i} className="pt-4 text-2xl font-bold">{b.h}</h2>
                    : b.list ? (
                      <ul key={i} className="space-y-2.5 rounded-xl bg-canvas p-6">
                        {b.list.map(l => <li key={l} className="flex items-start gap-3 text-ink"><CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{l}</li>)}
                      </ul>
                    )
                      : <p key={i} className="text-[1.05rem] leading-[1.85] text-body">{b.p}</p>,
                )}
              </div>
              <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-8">
                <Link to="/blog" className="group inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-brand">
                  <ArrowLeft className="h-4 w-4 transition-transform duration-300 group-hover:-translate-x-1" /> Back to all articles
                </Link>
                <Button to="/contact">Talk to an expert</Button>
              </div>
            </article>
          </Reveal>

          <aside className="space-y-6 lg:sticky lg:top-32 lg:self-start">
            <div className="rounded-2xl bg-ink p-7 text-white">
              <h3 className="text-xl font-bold !text-white">Need help with this?</h3>
              <p className="mt-2 text-sm text-white/70">Our team can assess your setup and recommend the right solution.</p>
              <div className="mt-5 space-y-2.5 text-sm">
                <a href={`tel:${company.phones[0].replace(/\s/g, '')}`} className="flex items-center gap-2 text-white/85 transition hover:text-white"><Phone className="h-4 w-4 text-brand-light" />{company.phones[0]}</a>
                <a href={`mailto:${company.email}`} className="flex items-center gap-2 text-white/85 transition hover:text-white"><Mail className="h-4 w-4 text-brand-light" />{company.email}</a>
              </div>
              <Button to="/contact" className="mt-6 w-full">Contact Us</Button>
            </div>
            <div className="rounded-2xl border border-line p-7">
              <h3 className="font-bold">Our Services</h3>
              <ul className="mt-4 divide-y divide-line">
                {services.map(s => (
                  <li key={s.id}>
                    <Link to={`/services#${s.id}`} className="group flex items-center gap-3 py-3 text-sm text-body transition-all duration-300 hover:pl-1 hover:text-brand">
                      <s.icon className="h-4 w-4 text-brand" />{s.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      {/* Related */}
      <section className="bg-canvas px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-3xl font-bold">More <span className="text-brand">articles</span></h2>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {related.map(p => <Reveal key={p.slug}><PostCard post={p} /></Reveal>)}
          </div>
        </div>
      </section>

      <CTA />
    </>
  )
}
