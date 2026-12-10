import { useEffect, useState } from 'react'
import { loadData, newId, resetData, saveData } from './lib/data'
import { Icon, Logo } from './components/ui'
import Login from './screens/Login'
import Dashboard from './screens/Dashboard'
import Jobs from './screens/Jobs'
import Candidates from './screens/Candidates'
import CandidateDetail from './screens/CandidateDetail'
import UploadCV from './screens/UploadCV'
import Scorecard from './screens/Scorecard'
import Shortlist from './screens/Shortlist'

const NAV = [
  { screen: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { screen: 'jobs', label: 'Jobs', icon: 'briefcase' },
  { screen: 'candidates', label: 'Candidates', icon: 'users' },
  { screen: 'upload', label: 'Upload CV', icon: 'upload' },
  { screen: 'shortlist', label: 'Shortlist', icon: 'star' },
]

const AUTH_KEY = 'talentlens_auth_v1'

function loadAuth() {
  try {
    const raw = localStorage.getItem(AUTH_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export default function App() {
  const [user, setUser] = useState(loadAuth)
  const [data, setData] = useState(loadData)
  const [route, setRoute] = useState({ screen: 'dashboard' })
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [toast, setToast] = useState('')

  useEffect(() => {
    saveData(data)
  }, [data])

  const showToast = (msg) => {
    setToast(msg)
    setTimeout(() => setToast(''), 3200)
  }

  const go = (next) => {
    setRoute(next)
    setSidebarOpen(false)
    window.scrollTo({ top: 0 })
  }

  const login = (u) => {
    localStorage.setItem(AUTH_KEY, JSON.stringify(u))
    setUser(u)
  }

  const logout = () => {
    localStorage.removeItem(AUTH_KEY)
    setUser(null)
    setRoute({ screen: 'dashboard' })
  }

  const pushActivity = (text, kind) => {
    setData((d) => ({
      ...d,
      activity: [{ id: newId('act'), at: new Date().toISOString().slice(0, 16).replace('T', ' '), text, kind }, ...d.activity].slice(0, 30),
    }))
  }

  const updateCandidate = (id, patch) => {
    setData((d) => ({ ...d, candidates: d.candidates.map((c) => (c.id === id ? { ...c, ...patch } : c)) }))
  }

  const handleStageChange = (id, stage) => {
    const c = data.candidates.find((x) => x.id === id)
    updateCandidate(id, { stage })
    pushActivity(`${c ? c.name : 'Candidate'} moved to ${stage}`, 'stage')
    showToast(`Moved to ${stage}`)
  }

  const handleShortlist = (id, reason) => {
    const c = data.candidates.find((x) => x.id === id)
    updateCandidate(id, { stage: 'Shortlisted', shortlistReason: reason, rejectReason: undefined })
    pushActivity(`${c ? c.name : 'Candidate'} shortlisted`, 'shortlist')
    showToast('Candidate shortlisted')
  }

  const handleReject = (id, reason) => {
    const c = data.candidates.find((x) => x.id === id)
    updateCandidate(id, { stage: 'Rejected', rejectReason: reason, shortlistReason: undefined })
    pushActivity(`${c ? c.name : 'Candidate'} rejected — ${reason}`, 'reject')
    showToast('Candidate rejected')
  }

  const handleAddJob = (job) => {
    setData((d) => ({ ...d, jobs: [...d.jobs, { ...job, id: newId('job') }] }))
    showToast('Job published')
  }

  const handleAddCandidate = (cand) => {
    const id = newId('cand')
    setData((d) => ({
      ...d,
      candidates: [
        {
          ...cand,
          id,
          stage: 'New',
          appliedAt: new Date().toISOString().slice(0, 10),
          scorecard: null,
        },
        ...d.candidates,
      ],
    }))
    pushActivity(`${cand.name} applied`, 'apply')
    showToast(`${cand.name} added to the pipeline`)
  }

  const handleSaveScorecard = (id, scorecard) => {
    const c = data.candidates.find((x) => x.id === id)
    updateCandidate(id, { scorecard, stage: c && c.stage === 'New' ? 'Interview' : c.stage })
    const avg = Object.values(scorecard.ratings).reduce((a, b) => a + b, 0) / Object.values(scorecard.ratings).length
    pushActivity(`${c ? c.name : 'Candidate'} interviewed — scorecard saved (${avg.toFixed(1)} / 5)`, 'interview')
    showToast('Scorecard saved')
  }

  const handleReset = () => {
    setData(resetData())
    setRoute({ screen: 'dashboard' })
    showToast('Demo data reset')
  }

  if (!user) return <Login onLogin={login} />

  const shortlistCount = data.candidates.filter((c) => c.stage === 'Shortlisted').length
  const newCount = data.candidates.filter((c) => c.stage === 'New').length

  const titles = {
    dashboard: ['Dashboard', 'Your hiring at a glance'],
    jobs: ['Jobs', 'Roles you are hiring for'],
    candidates: ['Candidates', 'Every application, ranked by fit'],
    candidate: ['Candidate profile', 'CV, match breakdown and interview'],
    upload: ['Upload CV', 'Parse a CV and score it against a job'],
    scorecard: ['Structured interview', 'Five anchored competencies, bias-checked'],
    shortlist: ['Shortlist', 'Finalists, ready for a decision'],
  }

  const sidebar = (
    <div className="flex h-full flex-col bg-white">
      <div className="flex items-center gap-3 px-5 pb-5 pt-6">
        <Logo />
        <div className="min-w-0">
          <p className="truncate text-[17px] font-bold leading-none tracking-tight text-stone-900">TalentLens</p>
          <p className="mt-1 text-[11px] font-medium text-stone-400">Mini ATS · Recruitment &amp; Selection</p>
        </div>
      </div>

      <nav className="flex-1 overflow-y-auto px-3">
        <p className="px-2 pb-2 pt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">Hiring</p>
        <div className="space-y-1">
          {NAV.map((item) => {
            const active = route.screen === item.screen || (item.screen === 'candidates' && route.screen === 'candidate')
            const badge = item.screen === 'candidates' ? newCount : item.screen === 'shortlist' ? shortlistCount : 0
            return (
              <button
                key={item.screen}
                onClick={() => go({ screen: item.screen })}
                className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold transition ${
                  active ? 'bg-indigo-50 text-indigo-700' : 'text-stone-600 hover:bg-stone-100 hover:text-stone-900'
                }`}
              >
                <Icon name={item.icon} className="h-5 w-5 shrink-0" />
                {item.label}
                {badge > 0 && (
                  <span className={`tnum ml-auto rounded-full px-2 py-0.5 text-[11px] font-bold ${active ? 'bg-indigo-600 text-white' : 'bg-stone-100 text-stone-600'}`}>
                    {badge}
                  </span>
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-6 rounded-2xl bg-indigo-50/70 p-4">
          <div className="flex items-center gap-2">
            <Icon name="shield" className="h-4 w-4 text-indigo-600" />
            <p className="text-xs font-bold text-indigo-900">Fair hiring, by design</p>
          </div>
          <p className="mt-1.5 text-xs leading-relaxed text-indigo-800/80">
            Structured interviews, transparent scores and a bias guard on every scorecard — so decisions are made
            on evidence, not first impressions.
          </p>
        </div>
      </nav>

      <div className="border-t border-stone-100 p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
            {user.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-semibold text-stone-900">{user.name}</p>
            <p className="truncate text-xs text-stone-400">{user.role}</p>
          </div>
          <button onClick={logout} className="rounded-lg p-2 text-stone-400 transition hover:bg-stone-100 hover:text-stone-700" title="Sign out" aria-label="Sign out">
            <Icon name="logout" className="h-4.5 w-4.5" />
          </button>
        </div>
        <button
          onClick={handleReset}
          className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-stone-200 px-3 py-2 text-xs font-semibold text-stone-500 transition hover:bg-stone-50 hover:text-stone-700"
        >
          <Icon name="refresh" className="h-3.5 w-3.5" /> Reset demo data
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 border-r border-stone-200/80 lg:block">
        {sidebar}
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fade-in absolute inset-0 bg-stone-900/40" onClick={() => setSidebarOpen(false)} />
          <aside className="fade-up absolute inset-y-0 left-0 w-72 shadow-2xl">{sidebar}</aside>
        </div>
      )}

      <div className="lg:pl-64">
        {/* Top bar */}
        <header className="sticky top-0 z-20 border-b border-stone-200/80 bg-stone-50/90 backdrop-blur">
          <div className="flex items-center gap-3 px-4 py-3.5 sm:px-8">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-stone-200 bg-white p-2 text-stone-600 lg:hidden"
              aria-label="Open menu"
            >
              <Icon name="dashboard" className="h-5 w-5" />
            </button>
            <div className="min-w-0 flex-1">
              <h1 className="truncate text-base font-bold text-stone-900 sm:text-lg">
                {titles[route.screen] ? titles[route.screen][0] : 'TalentLens'}
              </h1>
              <p className="hidden truncate text-xs text-stone-400 sm:block">
                {titles[route.screen] ? titles[route.screen][1] : ''}
              </p>
            </div>
            <span className="hidden items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-stone-500 ring-1 ring-inset ring-stone-200 sm:inline-flex">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" /> Demo data · stored locally
            </span>
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700">
              {user.name.split(' ').map((p) => p[0]).slice(0, 2).join('')}
            </div>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-8 sm:py-8">
          <div key={route.screen + (route.id || '') + (route.stage || '')} className="fade-up">
            {route.screen === 'dashboard' && <Dashboard data={data} user={user} go={go} />}
            {route.screen === 'jobs' && <Jobs data={data} go={go} onAddJob={handleAddJob} />}
            {route.screen === 'candidates' && (
              <Candidates data={data} go={go} initialJobId={route.jobId} initialStage={route.stage} />
            )}
            {route.screen === 'candidate' && (
              <CandidateDetail
                data={data}
                candidateId={route.id}
                go={go}
                onStageChange={handleStageChange}
                onShortlist={handleShortlist}
                onReject={handleReject}
              />
            )}
            {route.screen === 'upload' && (
              <UploadCV data={data} go={go} onAddCandidate={handleAddCandidate} initialJobId={route.jobId} />
            )}
            {route.screen === 'scorecard' && (
              <Scorecard data={data} candidateId={route.id} go={go} onSaveScorecard={handleSaveScorecard} user={user} />
            )}
            {route.screen === 'shortlist' && <Shortlist data={data} go={go} />}
          </div>
          <footer className="mt-10 border-t border-stone-200/70 pt-5 text-center text-xs text-stone-400">
            TalentLens — Mini ATS · HRM Semester Project · BS Software Engineering, University of Lahore · Presented by Malik Ali Hassan
          </footer>
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div className="fade-in fixed bottom-5 left-1/2 z-50 -translate-x-1/2">
          <div className="flex items-center gap-2 rounded-full bg-stone-900 px-4 py-2.5 text-sm font-semibold text-white shadow-xl">
            <Icon name="check" className="h-4 w-4 text-emerald-400" strokeWidth={3} />
            {toast}
          </div>
        </div>
      )}
    </div>
  )
}
