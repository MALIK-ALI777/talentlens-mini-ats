import { useState } from 'react'
import { Icon, Logo, PrimaryButton } from '../components/ui'

const DEMO_ACCOUNTS = [
  { email: 'hr@talentlens.app', password: 'demo1234', name: 'Ayesha Rahman', role: 'HR Admin' },
  { email: 'manager@talentlens.app', password: 'demo1234', name: 'Danish Iqbal', role: 'Hiring Manager' },
]

export default function Login({ onLogin }) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [showPw, setShowPw] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    const account = DEMO_ACCOUNTS.find(
      (a) => a.email.toLowerCase() === email.trim().toLowerCase() && a.password === password,
    )
    if (!account) {
      setError('Those credentials do not match a demo account. Try one of the demo accounts below.')
      return
    }
    onLogin({ name: account.name, email: account.email, role: account.role })
  }

  const fillDemo = (account) => {
    setEmail(account.email)
    setPassword(account.password)
    setError('')
  }

  return (
    <div className="flex min-h-screen bg-stone-50">
      {/* Brand panel */}
      <div className="relative hidden w-[46%] flex-col justify-between overflow-hidden bg-indigo-600 px-10 py-10 text-white lg:flex">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-indigo-500/60" />
        <div className="pointer-events-none absolute -bottom-32 -left-16 h-80 w-80 rounded-full bg-indigo-700/50" />
        <div className="relative">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 ring-1 ring-white/25">
              <Icon name="lens" className="h-6 w-6 text-white" strokeWidth={2.2} />
            </div>
            <div>
              <p className="text-lg font-bold leading-none tracking-tight">TalentLens</p>
              <p className="mt-1 text-xs font-medium text-indigo-200">Mini Applicant Tracking System</p>
            </div>
          </div>
        </div>

        <div className="relative max-w-md">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-indigo-200">Recruitment &amp; Selection</p>
          <h1 className="mt-3 text-4xl font-bold leading-[1.12] tracking-tight">
            Hire on evidence, not on first impressions.
          </h1>
          <p className="mt-4 text-[15px] leading-relaxed text-indigo-100">
            TalentLens screens every CV against the job&apos;s real requirements, ranks candidates by match
            score, and scores structured interviews — with a bias guard that flags halo effect and central
            tendency before a decision is made.
          </p>
          <div className="mt-8 grid grid-cols-3 gap-3">
            {[
              { v: '92%', l: 'Screening time saved' },
              { v: '5', l: 'Anchored competencies' },
              { v: '0', l: 'Unstructured interviews' },
            ].map((s) => (
              <div key={s.l} className="rounded-2xl bg-white/10 px-4 py-3 ring-1 ring-white/15">
                <p className="tnum text-xl font-bold">{s.v}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-indigo-200">{s.l}</p>
              </div>
            ))}
          </div>
        </div>

        <p className="relative text-xs text-indigo-200">
          HRM Semester Project · BS Software Engineering · University of Lahore
        </p>
      </div>

      {/* Form panel */}
      <div className="flex flex-1 items-center justify-center px-5 py-10 sm:px-10">
        <div className="fade-up w-full max-w-md">
          <div className="flex items-center gap-3 lg:hidden">
            <Logo />
            <div>
              <p className="text-lg font-bold leading-none tracking-tight text-stone-900">TalentLens</p>
              <p className="mt-1 text-xs font-medium text-stone-500">Mini Applicant Tracking System</p>
            </div>
          </div>

          <h2 className="mt-8 text-2xl font-bold tracking-tight text-stone-900 lg:mt-0">Welcome back</h2>
          <p className="mt-1.5 text-sm leading-relaxed text-stone-500">
            Sign in to review applications, run structured interviews and manage your shortlist.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-5">
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700" htmlFor="email">
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                required
              />
            </div>
            <div>
              <label className="mb-1.5 block text-sm font-semibold text-stone-700" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPw ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 pr-11 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 transition hover:text-stone-600"
                  aria-label={showPw ? 'Hide password' : 'Show password'}
                >
                  <Icon name="eye" className="h-5 w-5" />
                </button>
              </div>
            </div>

            {error && (
              <div className="flex items-start gap-2.5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-3 text-sm leading-snug text-rose-700">
                <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
                {error}
              </div>
            )}

            <PrimaryButton type="submit" className="w-full py-3">
              Sign in
              <Icon name="arrow" className="h-4 w-4" />
            </PrimaryButton>
          </form>

          <div className="mt-8 rounded-2xl border border-stone-200 bg-white p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">Demo accounts — click to fill</p>
            <div className="mt-3 space-y-2">
              {DEMO_ACCOUNTS.map((a) => (
                <button
                  key={a.email}
                  onClick={() => fillDemo(a)}
                  className="flex w-full items-center justify-between gap-3 rounded-xl border border-stone-200 px-3.5 py-2.5 text-left transition hover:border-indigo-300 hover:bg-indigo-50/50"
                >
                  <span>
                    <span className="block text-sm font-semibold text-stone-900">
                      {a.role} <span className="font-normal text-stone-400">· {a.name}</span>
                    </span>
                    <span className="tnum mt-0.5 block text-xs text-stone-500">
                      {a.email} · {a.password}
                    </span>
                  </span>
                  <Icon name="chevron" className="h-4 w-4 shrink-0 text-stone-400" />
                </button>
              ))}
            </div>
            <p className="mt-3 text-xs leading-relaxed text-stone-400">
              Demo prototype — data is stored in your browser only, nothing leaves this device.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
