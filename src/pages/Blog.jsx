import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Calendar, Clock } from 'lucide-react'
import { formatDate, posts } from '../data/blog'
import { Card, Reveal } from '../components/ui'
import { CTA, PageHero } from '../components/sections'

function Meta({ post, light = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-4 text-xs ${light ? 'text-white/75' : 'text-muted'}`}>
      <span className="flex items-center gap-1.5"><Calendar className="h-3.5 w-3.5" />{formatDate(post.date)}</span>
      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" />{post.readTime}</span>
    </div>
  )
}

export function PostCard({ post }) {
  return (
    <Link to={`/blog/${post.slug}`} className="block h-full">
      <Card className="flex h-full flex-col">
        <div className="relative h-52 overflow-hidden">
          <img src={post.image} alt={post.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
          <span className="absolute left-4 top-4 rounded-md bg-brand px-3 py-1 text-xs font-semibold text-white">{post.category}</span>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <Meta post={post} />
          <h3 className="mt-3 text-lg font-bold leading-snug transition-colors duration-300 group-hover:text-brand">{post.title}</h3>
          <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-body">{post.excerpt}</p>
          <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-semibold text-ink transition-colors duration-300 group-hover:text-brand">
            Read article <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </span>
        </div>
      </Card>
    </Link>
  )
}

export default function Blog() {
  const categories = ['All', ...new Set(posts.map(p => p.category))]
  const [cat, setCat] = useState('All')
  const [featured, ...rest] = posts
  const list = useMemo(() => (cat === 'All' ? rest : posts.filter(p => p.category === cat)), [cat])

  return (
    <>
      <PageHero crumb="Blog" eyebrow="Insights" title="IT insights for" highlight="growing businesses" image="/images/laptop.jpg"
        sub="Practical tips and guides on servers, networking, cybersecurity, cloud and software to help your business run better." />

      <section className="bg-white px-6 py-14 sm:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Featured post */}
          {cat === 'All' && (
            <Reveal>
              <Link to={`/blog/${featured.slug}`} className="group grid overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 transition-shadow duration-500 hover:shadow-2xl lg:grid-cols-2">
                <div className="relative h-64 overflow-hidden lg:h-full">
                  <img src={featured.image} alt={featured.title} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                  <span className="absolute left-5 top-5 rounded-md bg-ink px-3 py-1 text-xs font-semibold text-white">Featured</span>
                </div>
                <div className="flex flex-col justify-center p-8 sm:p-12">
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-brand">{featured.category}</span>
                  <h2 className="mt-3 text-2xl font-bold leading-snug transition-colors duration-300 group-hover:text-brand sm:text-3xl">{featured.title}</h2>
                  <p className="mt-4 leading-relaxed text-body">{featured.excerpt}</p>
                  <div className="mt-6"><Meta post={featured} /></div>
                  <span className="mt-7 inline-flex w-fit items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors duration-300 group-hover:bg-brand-dark">
                    Read article <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </div>
              </Link>
            </Reveal>
          )}

          {/* Category filter */}
          <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-b border-line pb-6">
            <h2 className="text-2xl font-bold">{cat === 'All' ? 'Latest articles' : cat}</h2>
            <div className="flex flex-wrap gap-2">
              {categories.map(c => (
                <button key={c} onClick={() => setCat(c)}
                  className={`rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 ${cat === c ? 'bg-ink text-white' : 'bg-canvas text-body hover:bg-brand-soft hover:text-brand'}`}>
                  {c}
                </button>
              ))}
            </div>
          </div>

          <motion.div layout className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {list.map(p => (
                <motion.div key={p.slug} layout initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.35 }}>
                  <PostCard post={p} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <CTA title="Have an IT challenge?" highlight="Let's talk." />
    </>
  )
}
