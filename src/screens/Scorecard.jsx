import { useState } from 'react'
import { COMPETENCIES, biasCheck, scorecardAverage } from '../lib/data'
import {
  Avatar, Card, GhostButton, Icon, PrimaryButton, ProgressBar, SectionLabel,
} from '../components/ui'

export default function Scorecard({ data, candidateId, go, onSaveScorecard, user }) {
  const { jobs, candidates } = data
  const candidate = candidates.find((c) => c.id === candidateId)
  const existing = candidate && candidate.scorecard
  const [ratings, setRatings] = useState(existing ? { ...existing.ratings } : {})
  const [notes, setNotes] = useState(existing ? { ...existing.notes } : {})
  const [saved, setSaved] = useState(false)

  if (!candidate) {
    return (
      <Card className="p-10 text-center">
        <p className="text-base font-semibold text-stone-900">Candidate not found</p>
        <div className="mt-5 flex justify-center">
          <PrimaryButton onClick={() => go({ screen: 'candidates' })}>Back to candidates</PrimaryButton>
        </div>
      </Card>
    )
  }

  const job = jobs.find((j) => j.id === candidate.jobId) || jobs[0]
  const flags = biasCheck(ratings)
  const answered = COMPETENCIES.filter((c) => typeof ratings[c.id] === 'number').length
  const avg = scorecardAverage(ratings)
  const complete = answered === COMPETENCIES.length

  const save = () => {
    if (!complete) return
    onSaveScorecard(candidate.id, {
      interviewer: user.role,
      date: new Date().toISOString().slice(0, 10),
      ratings: { ...ratings },
      notes: { ...notes },
    })
    setSaved(true)
  }

  return (
    <div className="space-y-6">
      <button onClick={() => go({ screen: 'candidate', id: candidate.id })} className="inline-flex items-center gap-1.5 text-sm font-semibold text-stone-500 transition hover:text-indigo-700">
        <Icon name="arrow" className="h-4 w-4 rotate-180" /> Back to {candidate.name.split(' ')[0]}
      </button>

      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">Structured interview</h1>
          <p className="mt-1 text-sm text-stone-500">
            Same five competencies, same anchored scales, for every candidate applying for {job.title}.
          </p>
        </div>
        <div className="flex items-center gap-3 rounded-2xl border border-stone-200 bg-white px-4 py-2.5">
          <Avatar name={candidate.name} size="sm" />
          <div>
            <p className="text-sm font-bold text-stone-900">{candidate.name}</p>
            <p className="text-xs text-stone-500">{job.title}</p>
          </div>
        </div>
      </div>

      {saved && (
        <div className="flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 px-5 py-4">
          <Icon name="check" className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
          <div>
            <p className="text-sm font-bold text-emerald-900">Scorecard saved</p>
            <p className="mt-0.5 text-sm text-emerald-800">
              Average {avg.toFixed(1)} / 5 · {flags.length === 0 ? 'No bias flags raised.' : `${flags.length} bias flag${flags.length > 1 ? 's' : ''} raised — review them below.`}
            </p>
          </div>
          <button onClick={() => go({ screen: 'candidate', id: candidate.id })} className="ml-auto shrink-0 text-sm font-semibold text-emerald-700 underline underline-offset-2">
            View candidate
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {/* Competencies */}
        <div className="space-y-5 xl:col-span-2">
          {COMPETENCIES.map((comp, idx) => {
            const v = ratings[comp.id]
            return (
              <Card key={comp.id} className="p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">
                      Competency {idx + 1} of 5
                    </p>
                    <h2 className="mt-1 text-base font-bold text-stone-900">{comp.label}</h2>
                    <p className="mt-0.5 text-sm text-stone-500">{comp.hint}</p>
                  </div>
                  {typeof v === 'number' && (
                    <span className="tnum shrink-0 rounded-full bg-indigo-50 px-3 py-1 text-sm font-bold text-indigo-700 ring-1 ring-inset ring-indigo-200">
                      {v} / 5
                    </span>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setRatings({ ...ratings, [comp.id]: n })}
                      className={`flex h-11 w-11 items-center justify-center rounded-xl text-sm font-bold ring-1 ring-inset transition active:scale-95 ${
                        v === n
                          ? 'bg-indigo-600 text-white ring-indigo-600 shadow-sm shadow-indigo-600/30'
                          : 'bg-white text-stone-600 ring-stone-300 hover:border-indigo-300 hover:bg-indigo-50/50 hover:text-indigo-700'
                      }`}
                      aria-label={`${comp.label}: rate ${n} out of 5`}
                    >
                      {n}
                    </button>
                  ))}
                  <span className="ml-1 self-center text-xs text-stone-400">1 = poor · 3 = solid · 5 = exceptional</span>
                </div>

                {typeof v === 'number' && (
                  <div className="fade-in mt-4 rounded-xl bg-indigo-50/70 px-4 py-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-indigo-500">What {v} / 5 means here</p>
                    <p className="mt-1 text-sm leading-relaxed text-indigo-900">{comp.anchors[v]}</p>
                  </div>
                )}

                <textarea
                  rows={2}
                  className="mt-4 w-full resize-none rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 placeholder:text-stone-400 outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  value={notes[comp.id] || ''}
                  onChange={(e) => setNotes({ ...notes, [comp.id]: e.target.value })}
                  placeholder={`Evidence for ${comp.label.toLowerCase()} — what did they actually say or do?`}
                />
              </Card>
            )
          })}

          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-stone-500">
              {answered} of 5 competencies scored
              {complete && <span className="font-semibold text-stone-800"> · Average <span className="tnum">{avg.toFixed(1)} / 5</span></span>}
            </p>
            <div className="flex gap-2">
              <GhostButton onClick={() => go({ screen: 'candidate', id: candidate.id })}>Cancel</GhostButton>
              <PrimaryButton onClick={save} disabled={!complete}>
                <Icon name="check" className="h-4 w-4" /> Save scorecard
              </PrimaryButton>
            </div>
          </div>
        </div>

        {/* Bias guard panel */}
        <div className="space-y-5">
          <Card className="sticky top-6 p-6">
            <div className="flex items-center gap-2.5">
              <div className={`flex h-9 w-9 items-center justify-center rounded-xl ${flags.length ? 'bg-amber-100 text-amber-700' : 'bg-emerald-100 text-emerald-700'}`}>
                <Icon name="shield" className="h-5 w-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-900">Bias guard</h2>
                <p className="text-xs text-stone-400">Checked live as you score</p>
              </div>
            </div>

            {answered === 0 ? (
              <p className="mt-4 text-sm leading-relaxed text-stone-500">
                Score the first competency and the guard starts watching for the rater errors HRM warns about:
                halo effect, central tendency and affinity bias.
              </p>
            ) : flags.length === 0 ? (
              <div className="mt-4 rounded-xl bg-emerald-50 px-4 py-3.5">
                <p className="flex items-center gap-2 text-sm font-bold text-emerald-800">
                  <Icon name="check" className="h-4 w-4" /> No bias flags
                </p>
                <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                  Your ratings spread across the scale and are not dominated by one first impression. Keep scoring
                  each competency on its own evidence.
                </p>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {flags.map((f, i) => (
                  <div key={i} className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3.5">
                    <p className="flex items-start gap-2 text-sm font-bold text-amber-900">
                      <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" /> {f.title}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-amber-900">{f.body}</p>
                  </div>
                ))}
              </div>
            )}

            {complete && (
              <div className="mt-5 border-t border-stone-100 pt-4">
                <SectionLabel>Overall interview score</SectionLabel>
                <div className="mt-2 flex items-end gap-3">
                  <p className="tnum text-4xl font-bold tracking-tight text-stone-900">{avg.toFixed(1)}</p>
                  <p className="pb-1 text-sm text-stone-500">/ 5 average across five competencies</p>
                </div>
                <ProgressBar value={(avg / 5) * 100} tone="bg-indigo-600" className="mt-3" />
              </div>
            )}

            <div className="mt-5 border-t border-stone-100 pt-4">
              <SectionLabel>Why this matters</SectionLabel>
              <ul className="mt-2.5 space-y-2.5 text-xs leading-relaxed text-stone-500">
                <li><span className="font-bold text-stone-700">Halo effect:</span> one strong answer lifts every later score.</li>
                <li><span className="font-bold text-stone-700">Central tendency:</span> scoring everyone 3/5 avoids hard calls — and hides real differences.</li>
                <li><span className="font-bold text-stone-700">Affinity bias:</span> favouring candidates who feel familiar. Same questions, same scales, same evidence notes — for everyone.</li>
              </ul>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
