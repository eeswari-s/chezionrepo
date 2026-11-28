const API_URL = (import.meta.env.VITE_API_URL || 'https://chezionbackend.onrender.com/api').replace(/\/$/, '')
const TOKEN_KEY = 'chezion_admin_token'

export const tokenStore = {
  get: () => localStorage.getItem(TOKEN_KEY),
  set: t => localStorage.setItem(TOKEN_KEY, t),
  clear: () => localStorage.removeItem(TOKEN_KEY),
}

export class ApiError extends Error {
  constructor(message, status, errors) {
    super(message)
    this.status = status
    this.errors = errors || []
  }
}

/* Called when the admin token is rejected so the app can redirect to login */
let onUnauthorized = () => {}
export const setUnauthorizedHandler = fn => { onUnauthorized = fn }

export async function api(path, { method = 'GET', body, auth = false } = {}) {
  const headers = { 'Content-Type': 'application/json' }
  if (auth) {
    const token = tokenStore.get()
    if (token) headers.Authorization = `Bearer ${token}`
  }

  let res
  try {
    res = await fetch(`${API_URL}${path}`, { method, headers, body: body ? JSON.stringify(body) : undefined })
  } catch {
    throw new ApiError('Unable to reach the server. Please check your connection and try again.', 0)
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.success === false) {
    if (auth && res.status === 401) onUnauthorized()
    throw new ApiError(data.message || 'Something went wrong. Please try again.', res.status, data.errors)
  }
  return data
}

/* Public */
export const submitEnquiry = payload => api('/enquiries', { method: 'POST', body: payload })

/* Admin */
export const adminApi = {
  login: (email, password) => api('/admin/auth/login', { method: 'POST', body: { email, password } }),
  me: () => api('/admin/auth/me', { auth: true }),
  changePassword: (currentPassword, newPassword) => api('/admin/auth/password', { method: 'PATCH', auth: true, body: { currentPassword, newPassword } }),
  list: params => api(`/admin/enquiries?${new URLSearchParams(params)}`, { auth: true }),
  get: id => api(`/admin/enquiries/${id}`, { auth: true }),
  setStatus: (id, status) => api(`/admin/enquiries/${id}/status`, { method: 'PATCH', auth: true, body: { status } }),
  remove: id => api(`/admin/enquiries/${id}`, { method: 'DELETE', auth: true }),
  addNote: (id, text) => api(`/admin/enquiries/${id}/notes`, { method: 'POST', auth: true, body: { text } }),
  editNote: (id, noteId, text) => api(`/admin/enquiries/${id}/notes/${noteId}`, { method: 'PATCH', auth: true, body: { text } }),
  deleteNote: (id, noteId) => api(`/admin/enquiries/${id}/notes/${noteId}`, { method: 'DELETE', auth: true }),
  resend: id => api(`/admin/enquiries/${id}/resend-notification`, { method: 'POST', auth: true }),
}
