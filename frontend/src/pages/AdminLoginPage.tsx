import { useState, type FormEvent } from 'react'
import { ArrowLeft, LoaderCircle, LockKeyhole } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { adminApi, getAdminApiError } from '../lib/admin-api'

export default function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError('')
    setIsSubmitting(true)

    try {
      await adminApi.post('/admin/auth/login', { email, password })
      navigate('/admin', { replace: true })
    } catch (requestError) {
      setError(getAdminApiError(requestError, 'Could not sign in. Try again.'))
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-stone-100 px-4 py-10 text-neutral-950">
      <section className="w-full max-w-[440px] rounded-3xl bg-white p-7 shadow-xl shadow-stone-200/70 sm:p-10">
        <Link
          className="mb-10 inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-neutral-950"
          to="/"
        >
          <ArrowLeft size={16} />
          Back to store
        </Link>

        <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl bg-neutral-950 text-white">
          <LockKeyhole size={21} />
        </div>
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-neutral-500">
          Zayra administration
        </p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight">Admin sign in</h1>
        <p className="mt-2 text-sm leading-6 text-neutral-500">
          Sign in with your configured administrator credentials.
        </p>

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          <label className="block space-y-2 text-sm font-medium">
            Email address
            <input
              autoComplete="username"
              className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 outline-none transition focus:border-neutral-700 focus:bg-white focus:ring-4 focus:ring-neutral-100"
              onChange={(event) => setEmail(event.target.value)}
              required
              type="email"
              value={email}
            />
          </label>

          <label className="block space-y-2 text-sm font-medium">
            Password
            <input
              autoComplete="current-password"
              className="h-12 w-full rounded-xl border border-stone-200 bg-stone-50 px-4 outline-none transition focus:border-neutral-700 focus:bg-white focus:ring-4 focus:ring-neutral-100"
              onChange={(event) => setPassword(event.target.value)}
              required
              type="password"
              value={password}
            />
          </label>

          {error && (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700" role="alert">
              {error}
            </p>
          )}

          <button
            className="flex h-12 w-full items-center justify-center gap-2 rounded-xl bg-neutral-950 px-4 text-sm font-semibold text-white transition hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-60"
            disabled={isSubmitting}
            type="submit"
          >
            {isSubmitting && <LoaderCircle className="animate-spin" size={17} />}
            {isSubmitting ? 'Signing in…' : 'Sign in'}
          </button>
        </form>
      </section>
    </main>
  )
}
