import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Inbox, MailX, RefreshCw, Search, StickyNote } from 'lucide-react'
import { adminApi } from '../lib/api'
import { STATUSES, Spinner, StatusBadge, StatusSelect, Toast, fmtDateTime, timeAgo, useToast } from './shared'

export default function Enquiries() {
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const status = params.get('status') || 'all'
  const page = Number(params.get('page')) || 1
  const search = params.get('q') || ''

  const [searchInput, setSearchInput] = useState(search)
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [updating, setUpdating] = useState(null)
  const { toast, show, close } = useToast()

  const update = useCallback(next => {
    const p = { status, page: String(page), q: search, ...next }
    if (p.status === 'all') delete p.status
    if (p.page === '1') delete p.page
    if (!p.q) delete p.q
    setParams(p)
  }, [status, page, search, setParams])

  const load = useCallback(async () => {
    setLoading(true); setError('')
    try {
      const r = await adminApi.list({ status, page, limit: 20, ...(search ? { search } : {}) })
      setData(r.data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }, [status, page, search])

  useEffect(() => { load() }, [load])

  // Debounced search
  useEffect(() => {
    if (searchInput === search) return
    const t = setTimeout(() => update({ q: searchInput.trim(), page: '1' }), 400)
    return () => clearTimeout(t)
  }, [searchInput, search, update])

  const changeStatus = async (id, next) => {
    setUpdating(id)
    try {
      await adminApi.setStatus(id, next)
      show('Status updated')
      await load()
    } catch (err) {
      show(err.message, 'error')
    } finally {
      setUpdating(null)
    }
  }

  const counts = data?.counts
  const cards = [{ value: 'all', label: 'All Enquiries', dot: 'bg-ink' }, ...STATUSES]

  return (
    <>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold sm:text-3xl">Enquiries</h1>
          <p className="mt-1 text-body">Messages submitted through the website contact form.</p>
        </div>
        <button onClick={load} className="inline-flex items-center gap-2 rounded-lg border border-line bg-white px-4 py-2.5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} /> Refresh
        </button>
      </div>

      {/* Status cards */}
      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6">
        {cards.map(c => {
          const active = status === c.value
          return (
            <button key={c.value} onClick={() => update({ status: c.value, page: '1' })}
              className={`rounded-xl border p-4 text-left transition-all duration-200 ${active ? 'border-brand bg-white shadow-md ring-2 ring-brand/15' : 'border-line bg-white hover:border-ink/20 hover:shadow-sm'}`}>
              <span className="flex items-center gap-2 text-xs font-semibold text-muted"><span className={`h-2 w-2 rounded-full ${c.dot}`} />{c.label}</span>
              <span className="mt-2 block font-display text-2xl font-bold text-ink">{counts ? counts[c.value] ?? 0 : '–'}</span>
            </button>
          )
        })}
      </div>

      {/* Search */}
      <div className="relative mt-6">
        <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input value={searchInput} onChange={e => setSearchInput(e.target.value)} placeholder="Search by name, email, phone, service or message..."
          className="w-full rounded-xl border border-line bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10" />
      </div>

      {/* List */}
      <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
        {error ? (
          <div className="p-10 text-center">
            <p className="text-brand">{error}</p>
            <button onClick={load} className="mt-3 text-sm font-semibold text-ink underline">Try again</button>
          </div>
        ) : !data && loading ? (
          <div className="grid place-items-center p-16 text-brand"><Spinner className="h-7 w-7" /></div>
        ) : data.items.length === 0 ? (
          <div className="p-16 text-center">
            <Inbox className="mx-auto h-10 w-10 text-muted" />
            <p className="mt-3 font-semibold text-ink">No enquiries found</p>
            <p className="mt-1 text-sm text-muted">{search || status !== 'all' ? 'Try a different filter or search.' : 'New website enquiries will appear here.'}</p>
          </div>
        ) : (
          <>
            {/* Desktop table */}
            <table className={`hidden w-full text-left text-sm transition-opacity md:table ${loading ? 'opacity-60' : ''}`}>
              <thead className="border-b border-line bg-canvas text-xs uppercase tracking-wider text-muted">
                <tr>
                  <th className="px-5 py-3 font-semibold">Contact</th>
                  <th className="px-5 py-3 font-semibold">Service / Message</th>
                  <th className="px-5 py-3 font-semibold">Received</th>
                  <th className="px-5 py-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {data.items.map(e => (
                  <tr key={e._id} onClick={() => navigate(`/admin/enquiries/${e._id}`)} className={`cursor-pointer transition-colors hover:bg-canvas ${e.status === 'new' ? 'bg-blue-50/40' : ''}`}>
                    <td className="px-5 py-4 align-top">
                      <p className="font-semibold text-ink">{e.name}</p>
                      <p className="text-muted">{e.email}</p>
                      {e.phone && <p className="text-muted">{e.phone}</p>}
                    </td>
                    <td className="max-w-md px-5 py-4 align-top">
                      {e.service && <p className="font-medium text-ink">{e.service}</p>}
                      <p className="line-clamp-2 text-body">{e.message}</p>
                      <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-muted">
                        {e.notesCount > 0 && <span className="flex items-center gap-1"><StickyNote className="h-3.5 w-3.5" />{e.notesCount} note{e.notesCount > 1 ? 's' : ''}</span>}
                        {!e.notification?.sent && <span className="flex items-center gap-1 text-brand"><MailX className="h-3.5 w-3.5" />Email not sent</span>}
                      </div>
                    </td>
                    <td className="whitespace-nowrap px-5 py-4 align-top">
                      <p className="text-ink">{timeAgo(e.createdAt)}</p>
                      <p className="text-xs text-muted">{fmtDateTime(e.createdAt)}</p>
                    </td>
                    <td className="px-5 py-4 align-top">
                      <StatusSelect value={e.status} disabled={updating === e._id} onChange={v => changeStatus(e._id, v)} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* Mobile cards */}
            <ul className="divide-y divide-line md:hidden">
              {data.items.map(e => (
                <li key={e._id} onClick={() => navigate(`/admin/enquiries/${e._id}`)} className="cursor-pointer p-4 transition-colors hover:bg-canvas">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-ink">{e.name}</p>
                      <p className="truncate text-sm text-muted">{e.email}</p>
                    </div>
                    <StatusBadge status={e.status} />
                  </div>
                  {e.service && <p className="mt-2 text-sm font-medium text-ink">{e.service}</p>}
                  <p className="mt-1 line-clamp-2 text-sm text-body">{e.message}</p>
                  <p className="mt-2 text-xs text-muted">{fmtDateTime(e.createdAt)}{e.notesCount > 0 && ` · ${e.notesCount} note${e.notesCount > 1 ? 's' : ''}`}</p>
                </li>
              ))}
            </ul>

            {/* Pagination */}
            {data.pagination.pages > 1 && (
              <div className="flex items-center justify-between border-t border-line px-5 py-3 text-sm">
                <span className="text-muted">Page {data.pagination.page} of {data.pagination.pages} · {data.pagination.total} total</span>
                <div className="flex gap-2">
                  <button disabled={page <= 1} onClick={() => update({ page: String(page - 1) })} className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-brand hover:text-brand disabled:opacity-40" aria-label="Previous page"><ChevronLeft className="h-4 w-4" /></button>
                  <button disabled={page >= data.pagination.pages} onClick={() => update({ page: String(page + 1) })} className="grid h-9 w-9 place-items-center rounded-lg border border-line transition hover:border-brand hover:text-brand disabled:opacity-40" aria-label="Next page"><ChevronRight className="h-4 w-4" /></button>
                </div>
              </div>
            )}
          </>
        )}
      </div>
      <Toast toast={toast} onClose={close} />
    </>
  )
}
