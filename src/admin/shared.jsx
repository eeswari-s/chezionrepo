import { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi, setUnauthorizedHandler, tokenStore } from '../lib/api'

/* ---------- Status metadata ---------- */

export const STATUSES = [
  { value: 'new', label: 'New', cls: 'bg-blue-50 text-blue-700 ring-blue-200', dot: 'bg-blue-500' },
  { value: 'contacted', label: 'Contacted', cls: 'bg-amber-50 text-amber-700 ring-amber-200', dot: 'bg-amber-500' },
  { value: 'in_progress', label: 'In Progress', cls: 'bg-violet-50 text-violet-700 ring-violet-200', dot: 'bg-violet-500' },
  { value: 'converted', label: 'Converted', cls: 'bg-green-50 text-green-700 ring-green-200', dot: 'bg-green-500' },
  { value: 'cancelled', label: 'Cancelled', cls: 'bg-slate-100 text-slate-600 ring-slate-200', dot: 'bg-slate-400' },
]
export const statusMeta = v => STATUSES.find(s => s.value === v) || STATUSES[0]

export function StatusBadge({ status }) {
  const s = statusMeta(status)
  return (
    <span className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${s.cls}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${s.dot}`} />{s.label}
    </span>
  )
}

export function StatusSelect({ value, onChange, disabled, className = '' }) {
  return (
    <select
      value={value}
      disabled={disabled}
      onChange={e => onChange(e.target.value)}
      onClick={e => e.stopPropagation()}
      className={`cursor-pointer rounded-lg border border-line bg-white px-3 py-2 text-sm font-medium text-ink outline-none transition focus:border-brand focus:ring-4 focus:ring-brand/10 disabled:opacity-60 ${className}`}
    >
      {STATUSES.map(s => <option key={s.value} value={s.value}>{s.label}</option>)}
    </select>
  )
}

/* ---------- Formatting ---------- */

export const fmtDateTime = d => new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' })
export const fmtDate = d => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
export function timeAgo(d) {
  const s = Math.floor((Date.now() - new Date(d)) / 1000)
  if (s < 60) return 'just now'
  const m = Math.floor(s / 60); if (m < 60) return `${m}m ago`
  const h = Math.floor(m / 60); if (h < 24) return `${h}h ago`
  const days = Math.floor(h / 24); if (days < 30) return `${days}d ago`
  return fmtDate(d)
}

/* ---------- Small UI ---------- */

export const inputCls = 'w-full rounded-lg border border-line bg-white px-4 py-2.5 text-sm text-ink outline-none transition-all duration-200 placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10'

export function Spinner({ className = 'h-5 w-5' }) {
  return <span className={`inline-block animate-spin rounded-full border-2 border-current border-t-transparent ${className}`} />
}

export function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return
    const t = setTimeout(onClose, 3500)
    return () => clearTimeout(t)
  }, [toast, onClose])
  if (!toast) return null
  return (
    <div className={`fixed bottom-6 right-6 z-[100] rounded-lg px-5 py-3 text-sm font-medium text-white shadow-xl transition-all ${toast.type === 'error' ? 'bg-brand' : 'bg-ink'}`}>
      {toast.message}
    </div>
  )
}

export function useToast() {
  const [toast, setToast] = useState(null)
  const show = useCallback((message, type = 'success') => setToast({ message, type, id: Date.now() }), [])
  const close = useCallback(() => setToast(null), [])
  return { toast, show, close }
}

/* ---------- Auth ---------- */

const AuthContext = createContext(null)
export const useAuth = () => useContext(AuthContext)

export function AuthProvider({ children }) {
  const navigate = useNavigate()
  const [admin, setAdmin] = useState(null)
  const [checking, setChecking] = useState(true)

  const logout = useCallback(() => {
    tokenStore.clear()
    setAdmin(null)
    navigate('/admin/login', { replace: true })
  }, [navigate])

  useEffect(() => {
    setUnauthorizedHandler(logout)
    if (!tokenStore.get()) { setChecking(false); return }
    adminApi.me()
      .then(r => setAdmin(r.data))
      .catch(() => tokenStore.clear())
      .finally(() => setChecking(false))
  }, [logout])

  const login = async (email, password) => {
    const r = await adminApi.login(email, password)
    tokenStore.set(r.data.token)
    setAdmin(r.data.admin)
  }

  return <AuthContext.Provider value={{ admin, checking, login, logout }}>{children}</AuthContext.Provider>
}
