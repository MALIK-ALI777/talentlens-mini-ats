import { scoreCandidate, scorecardAverage } from '../lib/data'
import { Avatar, Card, EmptyState, Icon, PrimaryButton, ScoreRing, StagePill } from '../components/ui'

export default function Shortlist({ data, go }) {
  const { jobs, candidates } = data
  const shortlisted = candidates
    .filter((c) => c.stage === 'Shortlisted')
    .map((c) => {
      const job = jobs.find((j) => j.id === c.jobId) || jobs[0]
      return { c, job, score: job ? scoreCandidate(job, c).total : 0, avg: c.scorecard ? scorecardAverage(c.scorecard.ratings) : null }
    })
    .sort((a, b) => b.score - a.score)

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">Shortlist</h1>
        <p className="mt-1 text-sm text-stone-500">
          {shortlisted.length} candidate{shortlisted.length === 1 ? '' : 's'} ready for a final decision — ranked by match score, with interview evidence beside each one.
        </p>
      </div>

      {shortlisted.length === 0 ? (
        <Card>
          <EmptyState
            icon="star"
            title="Nobody shortlisted yet"
            body="Shortlist a candidate from their profile and they will appear here with their match score and interview average, ready to compare side by side."
            action={<PrimaryButton onClick={() => go({ screen: 'candidates' })}><Icon name="users" className="h-4 w-4" /> Browse candidates</PrimaryButton>}
          />
        </Card>
      ) : (
        <div className="space-y-4">
          {shortlisted.map(({ c, job, score, avg }, i) => (
            <Card key={c.id} className="p-6 transition hover:border-indigo-200">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-base font-bold text-indigo-700">
                  #{i + 1}
                </div>
                <Avatar name={c.name} size="lg" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-lg font-bold text-stone-900">{c.name}</p>
                    <StagePill stage={c.stage} />
                  </div>
                  <p className="mt-0.5 text-sm text-stone-500">
                    {job.title} · {job.department} · {c.experienceYears} yr{c.experienceYears === 1 ? '' : 's'} experience · {c.education}
                  </p>
                  {c.shortlistReason && (
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">
                      <span className="font-semibold text-stone-800">Why shortlisted: </span>{c.shortlistReason}
                    </p>
                  )}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {c.skills.slice(0, 6).map((s) => (
                      <span key={s} className="rounded-lg bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">{s}</span>
                    ))}
                  </div>
                </div>
                <div className="flex shrink-0 items-center gap-6">
                  <div className="text-center">
                    <ScoreRing score={score} size={64} stroke={5} />
                    <p className="mt-1 text-xs font-medium text-stone-400">CV match</p>
                  </div>
                  <div className="text-center">
                    <p className="tnum flex h-16 w-16 items-center justify-center rounded-full bg-sky-50 text-lg font-bold text-sky-700 ring-1 ring-inset ring-sky-200">
                      {avg !== null ? avg.toFixed(1) : '—'}
                    </p>
                    <p className="mt-1 text-xs font-medium text-stone-400">Interview / 5</p>
                  </div>
                  <button
                    onClick={() => go({ screen: 'candidate', id: c.id })}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/25 transition hover:bg-indigo-700 active:scale-[0.98]"
                  >
                    Review <Icon name="chevron" className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {shortlisted.length > 0 && (
        <Card className="p-6">
          <div className="flex items-start gap-3">
            <Icon name="shield" className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" />
            <div>
              <h2 className="text-sm font-bold text-stone-900">Before you make the final call</h2>
              <p className="mt-1 text-sm leading-relaxed text-stone-500">
                Compare the same evidence for every candidate: CV match score, the five anchored interview scores,
                and the written reason for shortlisting. If two candidates are close, re-read the interview notes —
                not your memory of the conversation. The final decision is always made by a human, never by the
                score alone.
              </p>
            </div>
          </div>
        </Card>
      )}
    </div>
  )
}
