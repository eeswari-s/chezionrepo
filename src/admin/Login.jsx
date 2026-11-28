import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { Eye, EyeOff, LogIn } from 'lucide-react'
import { BrandI, LogoMark } from '../components/ui'
import { Spinner, inputCls, useAuth } from './shared'

export default function Login() {
  const { admin, checking, login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [show, setShow] = useState(false)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  if (!checking && admin) return <Navigate to="/admin" replace />

  const submit = async e => {
    e.preventDefault()
    const f = Object.fromEntries(new FormData(e.currentTarget))
    setBusy(true); setError('')
    try {
      await login(f.email, f.password)
      navigate(location.state?.from || '/admin', { replace: true })
    } catch (err) {
      setError(err.message)
      setBusy(false)
    }
  }

  return (
    <div className="grid min-h-screen lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <img src="/images/office.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/80 to-brand-dark/60" />
        <div className="relative flex h-full flex-col justify-between p-12">
          <Link to="/" className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white"><LogoMark className="h-9 w-9" /></span>
            <span className="font-display text-xl font-extrabold text-white">CHEZ<BrandI />ON</span>
          </Link>
          <div>
            <h1 className="text-4xl font-bold leading-tight !text-white">Enquiry management</h1>
            <p className="mt-3 max-w-md text-white/70">Track every website enquiry, update its status and keep notes in one place.</p>
          </div>
          <p className="text-sm text-white/50">© {new Date().getFullYear()} Chezion Technologies & Services Pvt Ltd</p>
        </div>
      </div>

      <div className="flex items-center justify-center bg-canvas px-6 py-12">
        <div className="w-full max-w-md">
          <div className="mb-8 flex items-center gap-3 lg:hidden">
            <LogoMark className="h-10 w-10" /><span className="font-display text-xl font-extrabold text-ink">CHEZ<BrandI />ON</span>
          </div>
          <h2 className="text-3xl font-bold">Admin login</h2>
          <p className="mt-2 text-body">Sign in to manage website enquiries.</p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Email</span>
              <input name="email" type="email" required autoComplete="username" className={inputCls} placeholder="info@cheziontech.com" />
            </label>
            <label className="block">
              <span className="mb-2 block text-sm font-semibold text-ink">Password</span>
              <span className="relative block">
                <input name="password" type={show ? 'text' : 'password'} required autoComplete="current-password" className={`${inputCls} pr-12`} />
                <button type="button" onClick={() => setShow(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted transition hover:text-ink" aria-label={show ? 'Hide password' : 'Show password'}>
                  {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </span>
            </label>
            {error && <p className="rounded-lg border border-brand/30 bg-brand-soft px-4 py-3 text-sm text-brand-dark">{error}</p>}
            <button disabled={busy} className="flex w-full items-center justify-center gap-2 rounded-lg bg-brand py-3 font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70">
              {busy ? <Spinner className="h-4 w-4" /> : <LogIn className="h-4 w-4" />} {busy ? 'Signing in...' : 'Sign in'}
            </button>
          </form>
          <Link to="/" className="mt-8 inline-block text-sm text-muted transition hover:text-brand">← Back to website</Link>
        </div>
      </div>
    </div>
  )
}
