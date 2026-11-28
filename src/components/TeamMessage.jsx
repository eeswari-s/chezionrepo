import { CheckCircle2, Quote } from 'lucide-react'
import { teamMessage } from '../data/site'
import { Button, Eyebrow, Photo, Reveal } from './ui'

/* "Message from Our Team" block. `compact` shows a shorter version with a link to the About page. */
export default function TeamMessage({ compact = false, className = 'bg-canvas' }) {
  return (
    <section id="team-message" className={`scroll-mt-28 px-6 py-16 sm:py-24 ${className}`}>
      <Reveal className="mx-auto max-w-7xl">
        <div className="grid overflow-hidden rounded-2xl border border-line bg-white shadow-xl shadow-ink/5 lg:grid-cols-[420px_1fr]">
          <div className="relative min-h-[320px] bg-ink sm:min-h-[300px]">
            <Photo src="/images/team.jpg" alt="Chezion team at work" rounded="rounded-none" className="absolute inset-0 h-full w-full opacity-60" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-8">
              <p className="font-display text-xl font-bold leading-snug text-white">Expertise across</p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {teamMessage.expertise.map(t => (
                  <li key={t} className="rounded-md border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-sm">{t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="p-6 sm:p-12">
            <Eyebrow>Our Team</Eyebrow>
            <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">
              Message from <span className="text-brand">Our Team</span>
            </h2>
            <Quote className="mt-6 h-9 w-9 text-brand/25" />
            <p className="mt-3 font-display text-base font-medium leading-relaxed text-ink sm:text-lg">{teamMessage.intro}</p>

            {!compact && teamMessage.paragraphs.map(p => (
              <p key={p.slice(0, 20)} className="mt-4 leading-relaxed text-body">{p}</p>
            ))}
            {compact && <p className="mt-4 leading-relaxed text-body">{teamMessage.paragraphs[0]}</p>}

            <p className="mt-6 flex items-start gap-3 border-l-4 border-brand bg-brand-soft/60 py-3 pl-4 pr-3 font-semibold text-ink">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-brand" />{teamMessage.closing}
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-5 border-t border-line pt-6">
              <p className="text-sm font-semibold text-ink">— Team Chezion Technologies & Services</p>
              {compact && <Button to="/about#team-message" variant="outline">Read More</Button>}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
