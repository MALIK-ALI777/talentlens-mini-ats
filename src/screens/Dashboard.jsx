import { STAGES, scoreCandidate } from '../lib/data'
import { Avatar, Card, Icon, PrimaryButton, ProgressBar, ScoreRing, SectionLabel, StagePill } from '../components/ui'

function timeAgo(dateStr) {
  const d = new Date(dateStr + 'T12:00:00')
  const days = Math.floor((Date.now() - d.getTime()) / 86400000)
  if (days <= 0) return 'Today'
  if (days === 1) return 'Yesterday'
  return `${days} days ago`
}

export default function Dashboard({ data, user, go }) {
  const { jobs, candidates, activity } = data
  const openJobs = jobs.filter((j) => j.status === 'Open')
  const shortlisted = candidates.filter((c) => c.stage === 'Shortlisted').length
  const interviewed = candidates.filter((c) => c.scorecard).length
  const avgScore =
    candidates.length > 0
      ? Math.round(
          candidates.reduce((s, c) => {
            const job = jobs.find((j) => j.id === c.jobId)
            return s + (job ? scoreCandidate(job, c).total : 0)
          }, 0) / candidates.length,
        )
      : 0
  const shortlistRate = candidates.length ? Math.round((shortlisted / candidates.length) * 100) : 0

  const stats = [
    { label: 'Open roles', value: openJobs.length, sub: `${jobs.reduce((s, j) => s + j.openings, 0)} openings in total`, icon: 'briefcase', tint: 'bg-indigo-50 text-indigo-600' },
    { label: 'Total applicants', value: candidates.length, sub: `${candidates.filter((c) => c.stage === 'New').length} waiting for first review`, icon: 'users', tint: 'bg-sky-50 text-sky-600' },
    { label: 'Avg. match score', value: `${avgScore}%`, sub: 'Across all applications', icon: 'target', tint: 'bg-emerald-50 text-emerald-600' },
    { label: 'Shortlist rate', value: `${shortlistRate}%`, sub: `${shortlisted} of ${candidates.length} candidates shortlisted`, icon: 'star', tint: 'bg-amber-50 text-amber-600' },
  ]

  const stageCounts = STAGES.map((s) => ({
    stage: s,
    count: candidates.filter((c) => c.stage === s).length,
  }))
  const maxStage = Math.max(1, ...stageCounts.map((s) => s.count))

  const kindIcon = { apply: 'users', interview: 'file', shortlist: 'star', stage: 'arrow', reject: 'x' }

  return (
    <div className="space-y-6">
      {/* Greeting */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">
            Good morning, {user.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-stone-500">
            Here is what needs your attention in hiring today — {candidates.filter((c) => c.stage === 'New').length} new applications are waiting for a first review.
          </p>
        </div>
        <PrimaryButton onClick={() => go({ screen: 'upload' })}>
          <Icon name="upload" className="h-4 w-4" />
          Upload CV
        </PrimaryButton>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-stone-500">{s.label}</p>
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${s.tint}`}>
                <Icon name={s.icon} className="h-5 w-5" />
              </div>
            </div>
            <p className="tnum mt-2 text-[32px] font-bold leading-none tracking-tight text-stone-900">{s.value}</p>
            <p className="mt-2 text-xs text-stone-400">{s.sub}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Pipeline */}
        <Card className="p-6 xl:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-stone-900">Hiring pipeline</h2>
              <p className="mt-0.5 text-xs text-stone-400">Candidates by stage, all roles</p>
            </div>
            <button
              onClick={() => go({ screen: 'candidates' })}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              View all <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-6 space-y-4">
            {stageCounts.map(({ stage, count }) => (
              <button key={stage} onClick={() => go({ screen: 'candidates', stage })} className="group block w-full text-left">
                <div className="flex items-center justify-between text-sm">
                  <StagePill stage={stage} />
                  <span className="tnum font-bold text-stone-900">{count}</span>
                </div>
                <ProgressBar
                  value={(count / maxStage) * 100}
                  tone={
                    stage === 'Shortlisted'
                      ? 'bg-emerald-500'
                      : stage === 'Rejected'
                        ? 'bg-rose-400'
                        : stage === 'Interview'
                          ? 'bg-sky-500'
                          : 'bg-indigo-500'
                  }
                  className="mt-2"
                />
              </button>
            ))}
          </div>
          <div className="mt-6 rounded-xl bg-indigo-50/70 px-4 py-3.5">
            <div className="flex items-start gap-2.5">
              <Icon name="shield" className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
              <p className="text-xs leading-relaxed text-indigo-900">
                <span className="font-bold">Bias guard is on.</span> Every interview scorecard is checked for
                halo effect and central tendency before a hiring decision is recorded.
              </p>
            </div>
          </div>
        </Card>

        {/* Open roles */}
        <Card className="p-6 xl:col-span-1">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-stone-900">Open roles</h2>
              <p className="mt-0.5 text-xs text-stone-400">Where the applications are going</p>
            </div>
            <button
              onClick={() => go({ screen: 'jobs' })}
              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
            >
              All jobs <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </div>
          <div className="mt-5 space-y-3">
            {openJobs.map((job) => {
              const applicants = candidates.filter((c) => c.jobId === job.id)
              const avg = applicants.length
                ? Math.round(applicants.reduce((s, c) => s + scoreCandidate(job, c).total, 0) / applicants.length)
                : 0
              return (
                <button
                  key={job.id}
                  onClick={() => go({ screen: 'candidates', jobId: job.id })}
                  className="w-full rounded-2xl border border-stone-200/80 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-bold text-stone-900">{job.title}</p>
                      <p className="mt-0.5 text-xs text-stone-500">
                        {job.department} · {job.location}
                      </p>
                    </div>
                    <ScoreRing score={avg} size={44} stroke={4} />
                  </div>
                  <div className="mt-3 flex items-center gap-4 text-xs text-stone-500">
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="users" className="h-3.5 w-3.5" /> {applicants.length} applicants
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Icon name="star" className="h-3.5 w-3.5" /> {applicants.filter((c) => c.stage === 'Shortlisted').length} shortlisted
                    </span>
                    <span className="ml-auto text-stone-400">avg match {avg}%</span>
                  </div>
                </button>
              )
            })}
          </div>
        </Card>

        {/* Recent activity */}
        <Card className="p-6 xl:col-span-1">
          <h2 className="text-base font-bold text-stone-900">Recent activity</h2>
          <p className="mt-0.5 text-xs text-stone-400">Latest hiring events, newest first</p>
          <div className="mt-5">
            {activity.slice(0, 7).map((a, i) => (
              <div key={a.id} className="relative flex gap-3 pb-5 last:pb-0">
                {i < activity.slice(0, 7).length - 1 && (
                  <span className="absolute left-[15px] top-8 h-[calc(100%-24px)] w-px bg-stone-200" />
                )}
                <div
                  className={`relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full ring-4 ring-white ${
                    a.kind === 'shortlist'
                      ? 'bg-emerald-100 text-emerald-700'
                      : a.kind === 'interview'
                        ? 'bg-sky-100 text-sky-700'
                        : a.kind === 'reject'
                          ? 'bg-rose-100 text-rose-700'
                          : 'bg-indigo-100 text-indigo-700'
                  }`}
                >
                  <Icon name={kindIcon[a.kind] || 'users'} className="h-4 w-4" />
                </div>
                <div className="min-w-0 pt-1">
                  <p className="text-sm leading-snug text-stone-800">{a.text}</p>
                  <p className="mt-0.5 text-xs text-stone-400">{timeAgo(a.at.slice(0, 10))} · {a.at.slice(11)}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Top candidates strip */}
      <Card className="p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-bold text-stone-900">Top candidates right now</h2>
            <p className="mt-0.5 text-xs text-stone-400">Highest match scores across all open roles</p>
          </div>
          <button
            onClick={() => go({ screen: 'candidates' })}
            className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
          >
            View all candidates <Icon name="chevron" className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {[...candidates]
            .map((c) => ({ c, score: scoreCandidate(jobs.find((j) => j.id === c.jobId) || jobs[0], c).total }))
            .sort((a, b) => b.score - a.score)
            .slice(0, 4)
            .map(({ c, score }) => {
              const job = jobs.find((j) => j.id === c.jobId)
              return (
                <button
                  key={c.id}
                  onClick={() => go({ screen: 'candidate', id: c.id })}
                  className="flex items-center gap-3 rounded-2xl border border-stone-200/80 p-4 text-left transition hover:border-indigo-300 hover:bg-indigo-50/40"
                >
                  <Avatar name={c.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-stone-900">{c.name}</p>
                    <p className="truncate text-xs text-stone-500">{job ? job.title : '—'}</p>
                    <div className="mt-1.5"><StagePill stage={c.stage} /></div>
                  </div>
                  <ScoreRing score={score} size={48} stroke={4} />
                </button>
              )
            })}
        </div>
      </Card>

      <p className="pb-2 text-center text-xs text-stone-400">
        {interviewed} interviews completed with structured scorecards · {shortlisted} candidates shortlisted
      </p>
    </div>
  )
}
