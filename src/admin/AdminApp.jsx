import { useEffect, useState } from 'react'
import { Link, Navigate, NavLink, Outlet, Route, Routes, useLocation } from 'react-router-dom'
import { ExternalLink, Inbox, KeyRound, LogOut, Menu, X } from 'lucide-react'
import { BrandI, LogoMark } from '../components/ui'
import { AuthProvider, Spinner, useAuth } from './shared'
import Login from './Login'
import Enquiries from './Enquiries'
import EnquiryDetail from './EnquiryDetail'
import Settings from './Settings'

function Protected() {
  const { admin, checking } = useAuth()
  const location = useLocation()
  if (checking) return <div className="grid min-h-screen place-items-center bg-canvas text-brand"><Spinner className="h-8 w-8" /></div>
  if (!admin) return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />
  return <Layout />
}

function Layout() {
  const { admin, logout } = useAuth()
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  const link = ({ isActive }) => `flex items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors ${isActive ? 'bg-brand text-white' : 'text-white/70 hover:bg-white/10 hover:text-white'}`

  const sidebar = (
    <div className="flex h-full flex-col bg-ink p-5">
      <Link to="/admin" className="flex items-center gap-2.5 px-2">
        <span className="grid h-10 w-10 place-items-center rounded-lg bg-white"><LogoMark className="h-8 w-8" /></span>
        <span className="leading-tight">
          <span className="block font-display text-lg font-extrabold text-white">CHEZ<BrandI />ON</span>
          <span className="block text-[0.65rem] font-semibold uppercase tracking-widest text-white/50">Admin Panel</span>
        </span>
      </Link>
      <nav className="mt-10 space-y-1">
        <NavLink to="/admin" end className={({ isActive }) => link({ isActive: isActive || pathname.startsWith('/admin/enquiries') })}>
          <Inbox className="h-4 w-4" /> Enquiries
        </NavLink>
        <NavLink to="/admin/settings" className={link}><KeyRound className="h-4 w-4" /> Change Password</NavLink>
        <a href="/" target="_blank" rel="noreferrer" className={link({ isActive: false })}><ExternalLink className="h-4 w-4" /> View Website</a>
      </nav>
      <div className="mt-auto border-t border-white/10 pt-5">
        <p className="px-2 text-sm font-semibold text-white">{admin.name}</p>
        <p className="truncate px-2 text-xs text-white/50">{admin.email}</p>
        <button onClick={logout} className="mt-4 flex w-full items-center gap-3 rounded-lg px-4 py-2.5 text-sm font-semibold text-white/70 transition-colors hover:bg-white/10 hover:text-white">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-canvas">
      <aside className="fixed inset-y-0 left-0 hidden w-64 lg:block">{sidebar}</aside>

      {/* Mobile top bar + drawer */}
      <header className="sticky top-0 z-30 flex items-center justify-between border-b border-line bg-white px-4 py-3 lg:hidden">
        <Link to="/admin" className="flex items-center gap-2 font-display font-extrabold text-ink"><LogoMark className="h-8 w-8" /> Admin</Link>
        <button onClick={() => setOpen(true)} className="grid h-10 w-10 place-items-center rounded-lg border border-line" aria-label="Open menu"><Menu className="h-5 w-5" /></button>
      </header>
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-ink/50" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-72">
            {sidebar}
            <button onClick={() => setOpen(false)} className="absolute right-3 top-4 grid h-9 w-9 place-items-center rounded-lg text-white/70 hover:bg-white/10" aria-label="Close menu"><X className="h-5 w-5" /></button>
          </div>
        </div>
      )}

      <main className="lg:pl-64">
        <div className="mx-auto max-w-7xl p-4 sm:p-8"><Outlet /></div>
      </main>
    </div>
  )
}

export default function AdminApp() {
  useEffect(() => {
    const meta = document.createElement('meta')
    meta.name = 'robots'; meta.content = 'noindex, nofollow'
    document.head.appendChild(meta)
    const prevTitle = document.title
    document.title = 'Admin | Chezion Technologies'
    return () => { meta.remove(); document.title = prevTitle }
  }, [])

  return (
    <AuthProvider>
      <Routes>
        <Route path="login" element={<Login />} />
        <Route element={<Protected />}>
          <Route index element={<Enquiries />} />
          <Route path="enquiries/:id" element={<EnquiryDetail />} />
          <Route path="settings" element={<Settings />} />
          <Route path="*" element={<Navigate to="/admin" replace />} />
        </Route>
      </Routes>
    </AuthProvider>
  )
}
