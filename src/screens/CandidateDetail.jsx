import { useState } from 'react'
import { COMPETENCIES, STAGES, scoreCandidate, scoreLabel, scorecardAverage } from '../lib/data'
import {
  Avatar, Card, GhostButton, Icon, Modal, PrimaryButton, ProgressBar,
  ScoreRing, SectionLabel, StagePill, inputCls, labelCls,
} from '../components/ui'

export default function CandidateDetail({ data, candidateId, go, onStageChange, onShortlist, onReject }) {
  const { jobs, candidates } = data
  const candidate = candidates.find((c) => c.id === candidateId)
  const [showStage, setShowStage] = useState(false)
  const [showReject, setShowReject] = useState(false)
  const [showShortlist, setShowShortlist] = useState(false)
  const [reason, setReason] = useState('')

  if (!candidate) {
    return (
      <Card className="p-10 text-center">
        <p className="text-base font-semibold text-stone-900">Candidate not found</p>
        <p className="mt-1 text-sm text-stone-500">They may have been removed from the demo data.</p>
        <div className="mt-5 flex justify-center">
          <PrimaryButton onClick={() => go({ screen: 'candidates' })}>Back to candidates</PrimaryButton>
        </div>
      </Card>
    )
  }

  const job = jobs.find((j) => j.id === candidate.jobId) || jobs[0]
  const score = scoreCandidate(job, candidate)
  const label = scoreLabel(score.total)
  const avg = candidate.scorecard ? scorecardAverage(candidate.scorecard.ratings) : null

  return (
    <div className="space-y-6">
      <button onClick={() => go({ screen: 'candidates' })} className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 transition hover:text-indigo-700">
        <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back to candidates
      </button>

      {/* Header card */}
      <Card className="p-6">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
          <Avatar name={candidate.name} size="lg" />
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-bold tracking-tight text-stone-900">{candidate.name}</h1>
              <StagePill stage={candidate.stage} />
            </div>
            <p className="mt-1 text-sm text-stone-500">
              Applied for <span className="font-semibold text-stone-700">{job.title}</span> · {job.department} · Applied {candidate.appliedAt} via {candidate.source}
            </p>
            <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-stone-600">
              <span className="inline-flex items-center gap-1.5"><Icon name="mail" className="h-4 w-4 text-stone-400" /> {candidate.email}</span>
              <span className="inline-flex items-center gap-1.5"><Icon name="phone" className="h-4 w-4 text-stone-400" /> {candidate.phone}</span>
              <span className="inline-flex items-center gap-1.5"><Icon name="pin" className="h-4 w-4 text-stone-400" /> {candidate.location}</span>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-4 rounded-2xl bg-stone-50 px-4 py-3">
            <ScoreRing score={score.total} size={72} stroke={6} />
            <div>
              <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${label.tone}`}>{label.label}</span>
              <p className="mt-1.5 text-xs leading-snug text-stone-500">
                Match vs {job.title}<br />requirements
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2 border-t border-stone-100 pt-5">
          <PrimaryButton onClick={() => go({ screen: 'scorecard', id: candidate.id })}>
            <Icon name="file" className="h-4 w-4" />
            {candidate.scorecard ? 'Edit interview scorecard' : 'Start structured interview'}
          </PrimaryButton>
          <GhostButton onClick={() => setShowStage(true)}>
            <Icon name="arrow" className="h-4 w-4" /> Move stage
          </GhostButton>
          {candidate.stage !== 'Shortlisted' && (
            <GhostButton onClick={() => setShowShortlist(true)}>
              <Icon name="star" className="h-4 w-4" /> Shortlist
            </GhostButton>
          )}
          {candidate.stage !== 'Rejected' && (
            <GhostButton danger onClick={() => setShowReject(true)}>
              <Icon name="x" className="h-4 w-4" /> Reject
            </GhostButton>
          )}
        </div>
      </Card>

      {candidate.shortlistReason && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <Icon name="star" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-bold text-emerald-900">Shortlisted</p>
            <p className="mt-0.5 text-sm leading-relaxed text-emerald-800">{candidate.shortlistReason}</p>
          </div>
        </div>
      )}
      {candidate.rejectReason && (
        <div className="flex items-start gap-3 rounded-2xl border border-rose-200 bg-rose-50 px-5 py-4">
          <Icon name="x" className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
          <div>
            <p className="text-sm font-bold text-rose-900">Rejected</p>
            <p className="mt-0.5 text-sm leading-relaxed text-rose-800">{candidate.rejectReason}</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-5">
        {/* CV summary */}
        <div className="space-y-6 xl:col-span-3">
          <Card className="p-6">
            <h2 className="text-base font-bold text-stone-900">CV summary</h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600">{candidate.summary}</p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">Experience</p>
                <p className="tnum mt-1 text-lg font-bold text-stone-900">
                  {candidate.experienceYears} yr{candidate.experienceYears === 1 ? '' : 's'}
                </p>
                <p className="text-xs text-stone-500">Job asks for {job.minExp} yr{job.minExp === 1 ? '' : 's'} minimum</p>
              </div>
              <div className="rounded-xl bg-stone-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">Education</p>
                <p className="mt-1 text-sm font-bold leading-snug text-stone-900">{candidate.education}</p>
                <p className="mt-0.5 text-xs text-stone-500">Required: {job.education}</p>
              </div>
            </div>
            <div className="mt-5">
              <SectionLabel>Skills found on CV</SectionLabel>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {candidate.skills.map((s) => {
                  const required = job.requirements.some((r) => r.skill === s)
                  return (
                    <span
                      key={s}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${
                        required ? 'bg-indigo-50 text-indigo-700 ring-indigo-200' : 'bg-stone-100 text-stone-600 ring-stone-200'
                      }`}
                    >
                      {s}{required ? ' · required' : ''}
                    </span>
                  )
                })}
              </div>
            </div>
          </Card>

          {/* Interview scorecard summary */}
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">Structured interview</h2>
              {candidate.scorecard && (
                <span className="tnum rounded-full bg-sky-50 px-3 py-1 text-sm font-bold text-sky-700 ring-1 ring-inset ring-sky-200">
                  {avg.toFixed(1)} / 5 average
                </span>
              )}
            </div>
            {candidate.scorecard ? (
              <div className="mt-5 space-y-4">
                {COMPETENCIES.map((comp) => {
                  const v = candidate.scorecard.ratings[comp.id]
                  return (
                    <div key={comp.id}>
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-sm font-semibold text-stone-800">{comp.label}</p>
                        <p className="tnum text-sm font-bold text-stone-900">{v} / 5</p>
                      </div>
                      <ProgressBar value={(v / 5) * 100} tone="bg-sky-500" className="mt-1.5" />
                      {candidate.scorecard.notes[comp.id] && (
                        <p className="mt-1.5 text-xs leading-relaxed text-stone-500">{candidate.scorecard.notes[comp.id]}</p>
                      )}
                    </div>
                  )
                })}
                <p className="border-t border-stone-100 pt-3 text-xs text-stone-400">
                  Interviewed by {candidate.scorecard.interviewer} · {candidate.scorecard.date} · Same five anchored
                  competencies for every candidate, so scores can be compared fairly.
                </p>
              </div>
            ) : (
              <div className="mt-4 rounded-xl bg-stone-50 px-4 py-4">
                <p className="text-sm leading-relaxed text-stone-600">
                  No interview yet. The structured scorecard asks the same five anchored questions for every
                  candidate — that is what keeps the halo effect and affinity bias out of the decision.
                </p>
                <div className="mt-3">
                  <PrimaryButton onClick={() => go({ screen: 'scorecard', id: candidate.id })}>
                    <Icon name="file" className="h-4 w-4" /> Start structured interview
                  </PrimaryButton>
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Score breakdown */}
        <div className="space-y-6 xl:col-span-2">
          <Card className="p-6">
            <h2 className="text-base font-bold text-stone-900">Why this score?</h2>
            <p className="mt-0.5 text-xs leading-relaxed text-stone-400">
              Transparent breakdown — HR can see exactly what the score is made of, instead of trusting a black box.
            </p>
            <div className="mt-5 space-y-3">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-stone-700">Skills match</span>
                  <span className="tnum font-bold text-stone-900">{score.skill} / 60</span>
                </div>
                <ProgressBar value={(score.skill / 60) * 100} className="mt-1.5" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-stone-700">Experience fit</span>
                  <span className="tnum font-bold text-stone-900">{score.experience} / 25</span>
                </div>
                <ProgressBar value={(score.experience / 25) * 100} tone="bg-sky-500" className="mt-1.5" />
              </div>
              <div>
                <div className="flex justify-between text-sm">
                  <span className="font-semibold text-stone-700">Education</span>
                  <span className="tnum font-bold text-stone-900">{score.education} / 15</span>
                </div>
                <ProgressBar value={(score.education / 15) * 100} tone="bg-emerald-500" className="mt-1.5" />
              </div>
            </div>
            <div className="mt-6 border-t border-stone-100 pt-4">
              <SectionLabel>Requirement by requirement</SectionLabel>
              <div className="mt-3 space-y-2.5">
                {score.breakdown.map((b) => (
                  <div key={b.skill} className="flex items-center justify-between gap-3 text-sm">
                    <span className="flex items-center gap-2 font-medium text-stone-700">
                      <span className={`flex h-5 w-5 items-center justify-center rounded-full ${b.matched ? 'bg-emerald-100 text-emerald-700' : 'bg-stone-100 text-stone-400'}`}>
                        <Icon name={b.matched ? 'check' : 'x'} className="h-3 w-3" strokeWidth={3} />
                      </span>
                      {b.skill}
                    </span>
                    <span className="text-xs text-stone-400">weight ×{b.weight}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <h2 className="text-base font-bold text-stone-900">Job applied for</h2>
            <p className="mt-2 text-sm font-semibold text-stone-800">{job.title}</p>
            <p className="text-xs text-stone-500">{job.department} · {job.location} · {job.salary}</p>
            <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-stone-600">{job.description}</p>
            <button onClick={() => go({ screen: 'candidates', jobId: job.id })} className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition hover:text-indigo-800">
              All applicants for this role <Icon name="chevron" className="h-3.5 w-3.5" />
            </button>
          </Card>
        </div>
      </div>

      {/* Move stage modal */}
      <Modal open={showStage} onClose={() => setShowStage(false)} title="Move to stage" subtitle={`Choose where ${candidate.name.split(' ')[0]} goes next in the pipeline.`}>
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {STAGES.map((s) => (
            <button
              key={s}
              onClick={() => { onStageChange(candidate.id, s); setShowStage(false) }}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition ${
                candidate.stage === s
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-800'
                  : 'border-stone-200 text-stone-700 hover:border-stone-300 hover:bg-stone-50'
              }`}
            >
              <StagePill stage={s} />
              {candidate.stage === s && <Icon name="check" className="h-4 w-4 text-indigo-600" />}
            </button>
          ))}
        </div>
      </Modal>

      {/* Shortlist modal */}
      <Modal open={showShortlist} onClose={() => setShowShortlist(false)} title="Shortlist candidate" subtitle="Shortlisting records a reason, so the decision can be explained later.">
        <label className={labelCls} htmlFor="shortlist-reason">Why is this candidate a good fit?</label>
        <textarea
          id="shortlist-reason"
          rows={3}
          className={`${inputCls} resize-none`}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Strongest React profile in the pool; interview average 4.4 / 5."
        />
        <div className="mt-5 flex justify-end gap-2">
          <GhostButton onClick={() => setShowShortlist(false)}>Cancel</GhostButton>
          <PrimaryButton
            onClick={() => { onShortlist(candidate.id, reason.trim() || 'Shortlisted by HR review.'); setShowShortlist(false); setReason('') }}
          >
            <Icon name="star" className="h-4 w-4" /> Shortlist
          </PrimaryButton>
        </div>
      </Modal>

      {/* Reject modal */}
      <Modal open={showReject} onClose={() => setShowReject(false)} title="Reject candidate" subtitle="A clear, job-related reason keeps the process fair and defensible.">
        <label className={labelCls} htmlFor="reject-reason">Reason for rejection</label>
        <textarea
          id="reject-reason"
          rows={3}
          className={`${inputCls} resize-none`}
          value={reason}
          onChange={(e) => setReason(e.target.value)}
          placeholder="e.g. Missing core requirements (JavaScript, React) and no relevant projects."
        />
        <div className="mt-5 flex justify-end gap-2">
          <GhostButton onClick={() => setShowReject(false)}>Cancel</GhostButton>
          <PrimaryButton
            className="bg-rose-600 shadow-rose-600/25 hover:bg-rose-700"
            onClick={() => { onReject(candidate.id, reason.trim() || 'Did not meet the role requirements.'); setShowReject(false); setReason('') }}
          >
            <Icon name="x" className="h-4 w-4" /> Reject candidate
          </PrimaryButton>
        </div>
      </Modal>
    </div>
  )
}
