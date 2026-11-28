import { useState } from 'react'
import { adminApi } from '../lib/api'
import { Spinner, Toast, inputCls, useToast } from './shared'

export default function Settings() {
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const { toast, show, close } = useToast()

  const submit = async e => {
    e.preventDefault()
    const form = e.currentTarget
    const f = Object.fromEntries(new FormData(form))
    setError('')
    if (f.newPassword !== f.confirm) return setError('New passwords do not match')
    setBusy(true)
    try {
      await adminApi.changePassword(f.currentPassword, f.newPassword)
      form.reset()
      show('Password updated successfully')
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <h1 className="text-2xl font-bold sm:text-3xl">Change password</h1>
      <p className="mt-1 text-body">Use at least 8 characters.</p>
      <form onSubmit={submit} className="mt-8 max-w-lg space-y-5 rounded-2xl border border-line bg-white p-6 sm:p-8">
        {[['currentPassword', 'Current password', 'current-password'], ['newPassword', 'New password', 'new-password'], ['confirm', 'Confirm new password', 'new-password']].map(([name, label, ac]) => (
          <label key={name} className="block">
            <span className="mb-2 block text-sm font-semibold text-ink">{label}</span>
            <input name={name} type="password" required minLength={name === 'currentPassword' ? 1 : 8} autoComplete={ac} className={inputCls} />
          </label>
        ))}
        {error && <p className="rounded-lg border border-brand/30 bg-brand-soft px-4 py-3 text-sm text-brand-dark">{error}</p>}
        <button disabled={busy} className="inline-flex items-center gap-2 rounded-lg bg-brand px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-brand-dark disabled:opacity-70">
          {busy && <Spinner className="h-4 w-4" />} Update password
        </button>
      </form>
      <Toast toast={toast} onClose={close} />
    </>
  )
}
