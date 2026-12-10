import { useMemo, useState } from 'react'
import { STAGES, scoreCandidate, scoreLabel } from '../lib/data'
import { Avatar, Card, EmptyState, Icon, PrimaryButton, ScoreRing, StagePill, inputCls } from '../components/ui'

export default function Candidates({ data, go, initialJobId, initialStage }) {
  const { jobs, candidates } = data
  const [query, setQuery] = useState('')
  const [stage, setStage] = useState(initialStage || 'All')
  const [jobId, setJobId] = useState(initialJobId || 'all')
  const [sort, setSort] = useState('score')

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    let list = candidates
      .map((c) => {
        const job = jobs.find((j) => j.id === c.jobId) || jobs[0]
        return { c, job, score: job ? scoreCandidate(job, c).total : 0 }
      })
      .filter(({ c, job }) => {
        if (stage !== 'All' && c.stage !== stage) return false
        if (jobId !== 'all' && c.jobId !== jobId) return false
        if (q && ![c.name, c.email, c.location, job.title, ...c.skills].join(' ').toLowerCase().includes(q)) return false
        return true
      })
    list.sort((a, b) =>
      sort === 'score' ? b.score - a.score : new Date(b.c.appliedAt) - new Date(a.c.appliedAt),
    )
    return list
  }, [candidates, jobs, query, stage, jobId, sort])

  const counts = useMemo(() => {
    const map = { All: candidates.length }
    STAGES.forEach((s) => { map[s] = candidates.filter((c) => c.stage === s).length })
    return map
  }, [candidates])

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">Candidates</h1>
          <p className="mt-1 text-sm text-stone-500">
            {rows.length} of {candidates.length} candidates · ranked by match score against the selected job
          </p>
        </div>
        <PrimaryButton onClick={() => go({ screen: 'upload' })}>
          <Icon name="upload" className="h-4 w-4" /> Upload CV
        </PrimaryButton>
      </div>

      <Card className="p-4 sm:p-5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
          <div className="relative flex-1">
            <Icon name="search" className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-stone-400" />
            <input
              className={`${inputCls} pl-10`}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search name, email, skill or location…"
            />
          </div>
          <select className={`${inputCls} lg:w-56`} value={jobId} onChange={(e) => setJobId(e.target.value)}>
            <option value="all">All jobs</option>
            {jobs.map((j) => <option key={j.id} value={j.id}>{j.title}</option>)}
          </select>
          <select className={`${inputCls} lg:w-44`} value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="score">Sort: best match</option>
            <option value="recent">Sort: most recent</option>
          </select>
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          {['All', ...STAGES].map((s) => (
            <button
              key={s}
              onClick={() => setStage(s)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ring-1 ring-inset transition ${
                stage === s
                  ? 'bg-indigo-600 text-white ring-indigo-600'
                  : 'bg-white text-stone-600 ring-stone-200 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              {s} <span className={`tnum ml-1 ${stage === s ? 'text-indigo-200' : 'text-stone-400'}`}>{counts[s]}</span>
            </button>
          ))}
        </div>
      </Card>

      {rows.length === 0 ? (
        <Card>
          <EmptyState
            icon="users"
            title="No candidates match"
            body="Try a different search or stage filter — or upload a CV to add the first candidate for this role."
            action={<PrimaryButton onClick={() => go({ screen: 'upload' })}><Icon name="upload" className="h-4 w-4" /> Upload CV</PrimaryButton>}
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {rows.map(({ c, job, score }) => {
            const label = scoreLabel(score)
            return (
              <Card key={c.id} className="transition hover:border-indigo-200 hover:shadow-md">
                <button onClick={() => go({ screen: 'candidate', id: c.id })} className="flex w-full flex-col gap-4 p-5 text-left sm:flex-row sm:items-center">
                  <Avatar name={c.name} size="lg" />
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <p className="text-base font-bold text-stone-900">{c.name}</p>
                      <StagePill stage={c.stage} />
                      {c.scorecard && (
                        <span className="inline-flex items-center gap-1 rounded-full bg-sky-50 px-2.5 py-0.5 text-xs font-semibold text-sky-700 ring-1 ring-inset ring-sky-200">
                          <Icon name="file" className="h-3 w-3" /> Interviewed
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 truncate text-sm text-stone-500">
                      {job ? job.title : '—'} · {c.location} · {c.experienceYears} yr{c.experienceYears === 1 ? '' : 's'} experience · Applied {c.appliedAt}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {c.skills.slice(0, 5).map((s) => (
                        <span key={s} className="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">{s}</span>
                      ))}
                      {c.skills.length > 5 && (
                        <span className="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-500">+{c.skills.length - 5} more</span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${label.tone}`}>
                        {label.label}
                      </span>
                      <p className="mt-1.5 text-xs text-stone-400">Match score</p>
                    </div>
                    <ScoreRing score={score} size={60} stroke={5} />
                    <Icon name="chevron" className="hidden h-5 w-5 text-stone-300 sm:block" />
                  </div>
                </button>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
