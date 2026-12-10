import { useRef, useState } from 'react'
import { parseCV, scoreCandidate, scoreLabel } from '../lib/data'
import {
  Avatar, Card, GhostButton, Icon, PrimaryButton, ScoreRing, SectionLabel,
  inputCls, labelCls,
} from '../components/ui'

const SAMPLE_CV = `Amina Siddiqui
amina.siddiqui@example.com | +92 300 5551234 | Lahore

BS Software Engineering, University of Lahore (2022–2026)

Experience: 1 year as Junior Frontend Developer at a Lahore startup. Built
React dashboards, worked with REST APIs, wrote SQL queries for reporting,
and shipped features with Git and Docker.

Skills: JavaScript, React, Node.js, SQL, Git, HTML, CSS, Docker

Final-year project: a multi-agent study assistant using Python, LangChain
and MongoDB.`

export default function UploadCV({ data, go, onAddCandidate, initialJobId }) {
  const { jobs } = data
  const [jobId, setJobId] = useState(initialJobId || (jobs[0] ? jobs[0].id : ''))
  const [text, setText] = useState('')
  const [fileName, setFileName] = useState('')
  const [parsed, setParsed] = useState(null)
  const [manual, setManual] = useState(false)
  const [mName, setMName] = useState('')
  const [mEmail, setMEmail] = useState('')
  const [mPhone, setMPhone] = useState('')
  const [mLocation, setMLocation] = useState('Lahore')
  const [mSkills, setMSkills] = useState('')
  const [mExp, setMExp] = useState(0)
  const [mEdu, setMEdu] = useState('')
  const [mSummary, setMSummary] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef(null)

  const job = jobs.find((j) => j.id === jobId) || jobs[0]

  const handleFile = (file) => {
    if (!file) return
    setFileName(file.name)
    const reader = new FileReader()
    reader.onload = (e) => {
      const content = String(e.target.result || '')
      setText(content)
      setParsed(parseCV(content))
    }
    reader.readAsText(file)
  }

  const handlePaste = (value) => {
    setText(value)
    setFileName('')
    setParsed(value.trim().length > 20 ? parseCV(value) : null)
  }

  const score = parsed && job ? scoreCandidate(job, {
    skills: parsed.skills,
    experienceYears: parsed.experienceYears,
    education: parsed.education,
  }) : null

  const addParsed = () => {
    if (!parsed || !job) return
    onAddCandidate({
      name: parsed.name || 'Unnamed candidate',
      email: parsed.email || 'not-provided@example.com',
      phone: parsed.phone || '—',
      location: 'Lahore',
      jobId: job.id,
      skills: parsed.skills,
      experienceYears: parsed.experienceYears,
      education: parsed.education || 'Not stated on CV',
      summary: parsed.summary || 'CV uploaded — summary not extracted. Review the original CV text before screening.',
      source: fileName ? `CV upload (${fileName})` : 'Pasted CV',
    })
    go({ screen: 'candidates', jobId: job.id })
  }

  const addManual = (e) => {
    e.preventDefault()
    if (!mName.trim() || !job) return
    onAddCandidate({
      name: mName.trim(),
      email: mEmail.trim() || 'not-provided@example.com',
      phone: mPhone.trim() || '—',
      location: mLocation.trim() || 'Lahore',
      jobId: job.id,
      skills: mSkills.split(',').map((s) => s.trim()).filter(Boolean),
      experienceYears: parseInt(mExp, 10) || 0,
      education: mEdu.trim() || 'Not stated',
      summary: mSummary.trim() || 'Added manually by HR.',
      source: 'Added manually',
    })
    go({ screen: 'candidates', jobId: job.id })
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">Upload a CV</h1>
        <p className="mt-1 text-sm text-stone-500">
          Drop in a CV as a .txt file or paste the text. TalentLens pulls out the name, contact details,
          skills and experience — then scores the candidate against the job.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <div className="space-y-5">
          <Card className="p-6">
            <label className={labelCls} htmlFor="upload-job">Score this CV against which job?</label>
            <select id="upload-job" className={inputCls} value={jobId} onChange={(e) => setJobId(e.target.value)}>
              {jobs.map((j) => <option key={j.id} value={j.id}>{j.title} — {j.department}</option>)}
            </select>

            <div
              className={`mt-5 flex flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-10 text-center transition ${
                dragOver ? 'border-indigo-500 bg-indigo-50/60' : 'border-stone-300 bg-stone-50/60'
              }`}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
              onDrop={(e) => { e.preventDefault(); setDragOver(false); handleFile(e.dataTransfer.files[0]) }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                <Icon name="upload" className="h-6 w-6" />
              </div>
              <p className="mt-3 text-sm font-semibold text-stone-900">
                {fileName ? fileName : 'Drop a .txt CV here, or click to choose'}
              </p>
              <p className="mt-1 text-xs text-stone-400">Plain-text .txt files work best for this demo.</p>
              <input
                ref={fileRef}
                type="file"
                accept=".txt,.md,text/plain"
                className="hidden"
                onChange={(e) => handleFile(e.target.files[0])}
              />
              <button
                type="button"
                onClick={() => fileRef.current && fileRef.current.click()}
                className="mt-4 rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 transition hover:border-stone-400 hover:bg-stone-50"
              >
                Choose file
              </button>
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between">
                <label className={labelCls} htmlFor="paste-cv">Or paste the CV text</label>
                <button
                  type="button"
                  onClick={() => { setText(SAMPLE_CV); setParsed(parseCV(SAMPLE_CV)); setFileName('') }}
                  className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
                >
                  Try a sample CV
                </button>
              </div>
              <textarea
                id="paste-cv"
                rows={9}
                className={`${inputCls} resize-y font-mono text-xs leading-relaxed`}
                value={text}
                onChange={(e) => handlePaste(e.target.value)}
                placeholder="Paste the full CV text here…"
              />
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-stone-900">Add a candidate manually</h2>
              <button
                onClick={() => setManual(!manual)}
                className="text-xs font-semibold text-indigo-600 transition hover:text-indigo-800"
              >
                {manual ? 'Hide form' : 'Show form'}
              </button>
            </div>
            {manual && (
              <form onSubmit={addManual} className="mt-5 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className={labelCls} htmlFor="m-name">Full name *</label>
                    <input id="m-name" className={inputCls} value={mName} onChange={(e) => setMName(e.target.value)} required />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="m-email">Email</label>
                    <input id="m-email" type="email" className={inputCls} value={mEmail} onChange={(e) => setMEmail(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="m-phone">Phone</label>
                    <input id="m-phone" className={inputCls} value={mPhone} onChange={(e) => setMPhone(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="m-loc">Location</label>
                    <input id="m-loc" className={inputCls} value={mLocation} onChange={(e) => setMLocation(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="m-exp">Experience (years)</label>
                    <input id="m-exp" type="number" min="0" className={inputCls} value={mExp} onChange={(e) => setMExp(e.target.value)} />
                  </div>
                  <div>
                    <label className={labelCls} htmlFor="m-edu">Education</label>
                    <input id="m-edu" className={inputCls} value={mEdu} onChange={(e) => setMEdu(e.target.value)} placeholder="e.g. BS Software Engineering" />
                  </div>
                </div>
                <div>
                  <label className={labelCls} htmlFor="m-skills">Skills (comma separated)</label>
                  <input id="m-skills" className={inputCls} value={mSkills} onChange={(e) => setMSkills(e.target.value)} placeholder="JavaScript, React, SQL" />
                </div>
                <div>
                  <label className={labelCls} htmlFor="m-summary">Short summary</label>
                  <textarea id="m-summary" rows={2} className={`${inputCls} resize-none`} value={mSummary} onChange={(e) => setMSummary(e.target.value)} />
                </div>
                <PrimaryButton type="submit" disabled={!mName.trim()}>
                  <Icon name="plus" className="h-4 w-4" /> Add candidate
                </PrimaryButton>
              </form>
            )}
          </Card>
        </div>

        {/* Parse preview */}
        <div>
          {parsed && score ? (
            <Card className="sticky top-6 p-6">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Avatar name={parsed.name || '?'} size="lg" />
                  <div>
                    <h2 className="text-lg font-bold text-stone-900">{parsed.name || 'Name not detected'}</h2>
                    <p className="text-sm text-stone-500">{parsed.email || 'No email found'} · {parsed.phone || 'No phone found'}</p>
                  </div>
                </div>
                <ScoreRing score={score.total} size={64} stroke={5} />
              </div>

              <div className="mt-5">
                <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${scoreLabel(score.total).tone}`}>
                  {scoreLabel(score.total).label} · {score.total}% match
                </span>
                <p className="mt-1.5 text-xs text-stone-400">Against {job.title}</p>
              </div>

              <div className="mt-5 space-y-4">
                <div>
                  <SectionLabel>Skills extracted</SectionLabel>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {parsed.skills.length > 0 ? parsed.skills.map((s) => {
                      const required = job.requirements.some((r) => r.skill === s)
                      return (
                        <span key={s} className={`rounded-lg px-2.5 py-1 text-xs font-semibold ring-1 ring-inset ${required ? 'bg-indigo-50 text-indigo-700 ring-indigo-200' : 'bg-stone-100 text-stone-600 ring-stone-200'}`}>
                          {s}
                        </span>
                      )
                    }) : <p className="text-sm text-stone-400">No recognised skills found in this CV.</p>}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-stone-50 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">Experience</p>
                    <p className="tnum mt-1 text-base font-bold text-stone-900">{parsed.experienceYears} yr{parsed.experienceYears === 1 ? '' : 's'}</p>
                  </div>
                  <div className="rounded-xl bg-stone-50 p-3.5">
                    <p className="text-xs font-semibold uppercase tracking-wide text-stone-400">Education</p>
                    <p className="mt-1 line-clamp-2 text-xs font-semibold leading-snug text-stone-900">{parsed.education || 'Not detected'}</p>
                  </div>
                </div>
                <div>
                  <SectionLabel>Missing requirements</SectionLabel>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {score.breakdown.filter((b) => !b.matched).map((b) => (
                      <span key={b.skill} className="rounded-lg bg-rose-50 px-2.5 py-1 text-xs font-semibold text-rose-700 ring-1 ring-inset ring-rose-200">{b.skill}</span>
                    ))}
                    {score.breakdown.every((b) => b.matched) && (
                      <p className="text-sm font-medium text-emerald-700">Meets every listed requirement.</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-6 flex gap-2 border-t border-stone-100 pt-5">
                <PrimaryButton onClick={addParsed} className="flex-1">
                  <Icon name="check" className="h-4 w-4" /> Add to pipeline
                </PrimaryButton>
                <GhostButton onClick={() => { setParsed(null); setText(''); setFileName('') }}>Discard</GhostButton>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-stone-400">
                The score is a screening aid, not a decision. HR reviews every candidate before moving them
                forward — a human always makes the final call.
              </p>
            </Card>
          ) : (
            <Card className="sticky top-6 p-6">
              <h2 className="text-base font-bold text-stone-900">What happens next?</h2>
              <ol className="mt-4 space-y-4">
                {[
                  { t: '1. Parse', d: 'Name, email, phone, skills, experience and education are pulled out of the CV text automatically.' },
                  { t: '2. Score', d: 'The candidate is scored against the job — skills (60%), experience fit (25%), education (15%) — with a full breakdown.' },
                  { t: '3. Review', d: 'You check the extracted details, then add the candidate to the pipeline at the New stage.' },
                ].map((s) => (
                  <li key={s.t} className="flex gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-50 text-xs font-bold text-indigo-700">{s.t[0]}</span>
                    <div>
                      <p className="text-sm font-bold text-stone-900">{s.t}</p>
                      <p className="mt-0.5 text-sm leading-relaxed text-stone-500">{s.d}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <div className="mt-6 rounded-xl bg-amber-50 px-4 py-3.5">
                <div className="flex items-start gap-2.5">
                  <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <p className="text-xs leading-relaxed text-amber-900">
                    <span className="font-bold">Fairness note.</span> The parser only reads job-related facts —
                    skills, experience, education. It ignores photos, age, gender and university prestige, which is
                    exactly where affinity bias usually starts.
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}
