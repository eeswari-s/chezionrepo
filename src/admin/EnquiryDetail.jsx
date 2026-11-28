import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, Mail, MailCheck, MailX, Pencil, Phone, Save, Trash2, X } from 'lucide-react'
import { adminApi } from '../lib/api'
import { Spinner, StatusBadge, StatusSelect, Toast, fmtDateTime, inputCls, statusMeta, timeAgo, useToast } from './shared'

function Panel({ title, children, action }) {
  return (
    <section className="rounded-2xl border border-line bg-white">
      <div className="flex items-center justify-between border-b border-line px-6 py-4">
        <h2 className="font-display text-base font-bold">{title}</h2>
        {action}
      </div>
      <div className="p-6">{children}</div>
    </section>
  )
}

function Note({ note, onSave, onDelete, busy }) {
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(note.text)
  const edited = new Date(note.updatedAt) - new Date(note.createdAt) > 1000

  return (
    <li className="group rounded-xl border border-line bg-canvas p-4">
      {editing ? (
        <>
          <textarea value={text} onChange={e => setText(e.target.value)} rows={3} maxLength={2000} className={inputCls} />
          <div className="mt-2 flex gap-2">
            <button disabled={busy || !text.trim()} onClick={async () => { if (await onSave(text)) setEditing(false) }}
              className="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-xs font-semibold text-white disabled:opacity-50"><Save className="h-3.5 w-3.5" />Save</button>
            <button onClick={() => { setEditing(false); setText(note.text) }} className="inline-flex items-center gap-1.5 rounded-lg border border-line bg-white px-3 py-1.5 text-xs font-semibold"><X className="h-3.5 w-3.5" />Cancel</button>
          </div>
        </>
      ) : (
        <>
          <p className="whitespace-pre-wrap text-sm text-ink">{note.text}</p>
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="text-xs text-muted">{note.author || 'Admin'} · {fmtDateTime(note.createdAt)}{edited && ' · edited'}</p>
            <div className="flex gap-1 opacity-100 transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
              <button onClick={() => setEditing(true)} className="grid h-7 w-7 place-items-center rounded-md text-muted transition hover:bg-white hover:text-ink" aria-label="Edit note"><Pencil className="h-3.5 w-3.5" /></button>
              <button disabled={busy} onClick={onDelete} className="grid h-7 w-7 place-items-center rounded-md text-muted transition hover:bg-white hover:text-brand" aria-label="Delete note"><Trash2 className="h-3.5 w-3.5" /></button>
            </div>
          </div>
        </>
      )}
    </li>
  )
}

export default function EnquiryDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [enq, setEnq] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(null) // key of the action in progress
  const [noteText, setNoteText] = useState('')
  const { toast, show, close } = useToast()

  useEffect(() => {
    adminApi.get(id).then(r => setEnq(r.data)).catch(err => setError(err.message))
  }, [id])

  const run = async (key, fn, okMessage) => {
    setBusy(key)
    try {
      const r = await fn()
      if (r?.data) setEnq(r.data)
      if (okMessage) show(okMessage)
      return true
    } catch (err) {
      show(err.message, 'error')
      return false
    } finally {
      setBusy(null)
    }
  }

  if (error) return (
    <div className="rounded-2xl border border-line bg-white p-10 text-center">
      <p className="text-brand">{error}</p>
      <Link to="/admin" className="mt-4 inline-block text-sm font-semibold underline">Back to enquiries</Link>
    </div>
  )
  if (!enq) return <div className="grid place-items-center p-20 text-brand"><Spinner className="h-8 w-8" /></div>

  const addNote = async e => {
    e.preventDefault()
    if (!noteText.trim()) return
    if (await run('note', () => adminApi.addNote(id, noteText.trim()), 'Note added')) setNoteText('')
  }

  const remove = async () => {
    if (!window.confirm(`Delete the enquiry from ${enq.name}? This cannot be undone.`)) return
    if (await run('delete', () => adminApi.remove(id), 'Enquiry deleted')) navigate('/admin', { replace: true })
  }

  const notes = [...enq.notes].reverse()
  const history = [...(enq.statusHistory || [])].reverse()

  return (
    <>
      <button onClick={() => navigate(-1)} className="inline-flex items-center gap-2 text-sm font-semibold text-muted transition hover:text-brand">
        <ArrowLeft className="h-4 w-4" /> Back to enquiries
      </button>

      <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-bold sm:text-3xl">{enq.name}</h1>
            <StatusBadge status={enq.status} />
          </div>
          <p className="mt-1 text-sm text-muted">Received {fmtDateTime(enq.createdAt)} ({timeAgo(enq.createdAt)})</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={`mailto:${enq.email}?subject=${encodeURIComponent('Re: Your enquiry with Chezion Technologies')}`} className="inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"><Mail className="h-4 w-4" />Reply by email</a>
          {enq.phone && <a href={`tel:${enq.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand"><Phone className="h-4 w-4" />Call</a>}
        </div>
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-[1fr_360px]">
        <div className="space-y-6">
          <Panel title="Enquiry details">
            <dl className="grid gap-5 sm:grid-cols-2">
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Email</dt><dd className="mt-1 break-all"><a href={`mailto:${enq.email}`} className="font-medium text-ink hover:text-brand">{enq.email}</a></dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Phone</dt><dd className="mt-1">{enq.phone ? <a href={`tel:${enq.phone.replace(/\s/g, '')}`} className="font-medium text-ink hover:text-brand">{enq.phone}</a> : <span className="text-muted">Not provided</span>}</dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Service</dt><dd className="mt-1 font-medium text-ink">{enq.service || <span className="text-muted">Not selected</span>}</dd></div>
              <div><dt className="text-xs font-semibold uppercase tracking-wider text-muted">Submitted from</dt><dd className="mt-1 text-ink">{enq.meta?.page || '—'}</dd></div>
            </dl>
            <div className="mt-6">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">Message</p>
              <p className="mt-2 whitespace-pre-wrap rounded-xl bg-canvas p-5 leading-relaxed text-ink">{enq.message}</p>
            </div>
          </Panel>

          <Panel title={`Notes (${enq.notes.length})`}>
            <form onSubmit={addNote}>
              <textarea value={noteText} onChange={e => setNoteText(e.target.value)} rows={3} maxLength={2000}
                placeholder="Add a note, e.g. Called the customer, sending a quote on Monday..." className={inputCls} />
              <button disabled={busy || !noteText.trim()} className="mt-3 inline-flex items-center gap-2 rounded-lg bg-ink px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-black disabled:opacity-50">
                {busy === 'note' && <Spinner className="h-4 w-4" />} Add note
              </button>
            </form>
            {notes.length > 0 ? (
              <ul className="mt-6 space-y-3">
                {notes.map(n => (
                  <Note key={n._id} note={n} busy={busy}
                    onSave={text => run('note-edit', () => adminApi.editNote(id, n._id, text), 'Note updated')}
                    onDelete={() => window.confirm('Delete this note?') && run('note-delete', () => adminApi.deleteNote(id, n._id), 'Note deleted')} />
                ))}
              </ul>
            ) : <p className="mt-6 text-sm text-muted">No notes yet.</p>}
          </Panel>
        </div>

        <div className="space-y-6">
          <Panel title="Status">
            <StatusSelect value={enq.status} disabled={busy} className="w-full" onChange={v => run('status', () => adminApi.setStatus(id, v), `Marked as ${statusMeta(v).label}`)} />
            <ol className="mt-6 space-y-4 border-l-2 border-line pl-5">
              {history.map((h, i) => (
                <li key={i} className="relative">
                  <span className={`absolute -left-[27px] top-1 h-3 w-3 rounded-full ring-4 ring-white ${statusMeta(h.to).dot}`} />
                  <p className="text-sm font-semibold text-ink">{h.from ? `${statusMeta(h.from).label} → ${statusMeta(h.to).label}` : `Created as ${statusMeta(h.to).label}`}</p>
                  <p className="text-xs text-muted">{h.by || 'System'} · {fmtDateTime(h.at)}</p>
                </li>
              ))}
            </ol>
          </Panel>

          <Panel title="Email notification">
            {enq.notification?.sent ? (
              <p className="flex items-start gap-3 text-sm text-ink"><MailCheck className="h-5 w-5 shrink-0 text-green-600" />Sent to the company inbox{enq.notification.sentAt && ` on ${fmtDateTime(enq.notification.sentAt)}`}.</p>
            ) : (
              <>
                <p className="flex items-start gap-3 text-sm text-ink"><MailX className="h-5 w-5 shrink-0 text-brand" />The notification email was not sent.</p>
                {enq.notification?.error && <p className="mt-2 break-words rounded-lg bg-canvas p-3 text-xs text-muted">{enq.notification.error}</p>}
              </>
            )}
            <button disabled={busy} onClick={() => run('resend', () => adminApi.resend(id), 'Notification email sent')}
              className="mt-4 inline-flex items-center gap-2 rounded-lg border border-line px-4 py-2 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand disabled:opacity-50">
              {busy === 'resend' && <Spinner className="h-4 w-4" />} {enq.notification?.sent ? 'Send again' : 'Retry sending'}
            </button>
          </Panel>

          <Panel title="Danger zone">
            <p className="text-sm text-body">Permanently delete this enquiry and its notes.</p>
            <button disabled={busy} onClick={remove} className="mt-4 inline-flex items-center gap-2 rounded-lg border border-brand/40 px-4 py-2 text-sm font-semibold text-brand transition hover:bg-brand hover:text-white disabled:opacity-50">
              <Trash2 className="h-4 w-4" /> Delete enquiry
            </button>
          </Panel>
        </div>
      </div>
      <Toast toast={toast} onClose={close} />
    </>
  )
}
