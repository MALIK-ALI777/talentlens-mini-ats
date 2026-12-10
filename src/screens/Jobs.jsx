import { useState } from 'react'
import { SKILL_KEYWORDS, scoreCandidate } from '../lib/data'
import {
  Card, EmptyState, GhostButton, Icon, Modal, PrimaryButton, ScoreRing,
  SectionLabel, inputCls, labelCls,
} from '../components/ui'

export default function Jobs({ data, go, onAddJob }) {
  const { jobs, candidates } = data
  const [showForm, setShowForm] = useState(false)
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('Engineering')
  const [location, setLocation] = useState('Lahore · Hybrid')
  const [type, setType] = useState('Full-time')
  const [openings, setOpenings] = useState(1)
  const [salary, setSalary] = useState('')
  const [minExp, setMinExp] = useState(0)
  const [education, setEducation] = useState('')
  const [description, setDescription] = useState('')
  const [skillInput, setSkillInput] = useState('')
  const [requirements, setRequirements] = useState([])

  const addSkill = () => {
    const skill = skillInput.trim()
    if (!skill) return
    if (requirements.some((r) => r.skill.toLowerCase() === skill.toLowerCase())) return
    setRequirements([...requirements, { skill, weight: 2 }])
    setSkillInput('')
  }

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim() || requirements.length === 0) return
    onAddJob({
      title: title.trim(),
      department,
      location,
      type,
      openings: Math.max(1, parseInt(openings, 10) || 1),
      salary: salary.trim() || 'To be discussed',
      status: 'Open',
      posted: new Date().toISOString().slice(0, 10),
      description: description.trim() || 'No description added yet.',
      requirements,
      minExp: parseInt(minExp, 10) || 0,
      education: education.trim() || 'Relevant degree preferred',
    })
    setShowForm(false)
    setTitle(''); setDescription(''); setSalary(''); setEducation('')
    setRequirements([]); setOpenings(1); setMinExp(0)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-stone-900 sm:text-[28px]">Jobs</h1>
          <p className="mt-1 text-sm text-stone-500">
            {jobs.filter((j) => j.status === 'Open').length} open roles · {candidates.length} applications in total
          </p>
        </div>
        <PrimaryButton onClick={() => setShowForm(true)}>
          <Icon name="plus" className="h-4 w-4" /> Create job
        </PrimaryButton>
      </div>

      {jobs.length === 0 ? (
        <Card>
          <EmptyState
            icon="briefcase"
            title="No jobs yet"
            body="Create your first role and TalentLens will start ranking every CV that comes in against its requirements."
            action={<PrimaryButton onClick={() => setShowForm(true)}><Icon name="plus" className="h-4 w-4" /> Create job</PrimaryButton>}
          />
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {jobs.map((job) => {
            const applicants = candidates.filter((c) => c.jobId === job.id)
            const avg = applicants.length
              ? Math.round(applicants.reduce((s, c) => s + scoreCandidate(job, c).total, 0) / applicants.length)
              : 0
            const top = [...applicants]
              .sort((a, b) => scoreCandidate(job, b).total - scoreCandidate(job, a).total)
              .slice(0, 3)
            return (
              <Card key={job.id} className="flex flex-col p-6">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h2 className="text-lg font-bold tracking-tight text-stone-900">{job.title}</h2>
                      <span className="rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                        {job.status}
                      </span>
                    </div>
                    <p className="mt-1 text-sm text-stone-500">
                      {job.department} · {job.location} · {job.type}
                    </p>
                  </div>
                  <ScoreRing score={avg} size={52} stroke={5} />
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-stone-600">{job.description}</p>

                <div className="mt-4">
                  <SectionLabel>Required skills</SectionLabel>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {job.requirements.map((r) => (
                      <span key={r.skill} className="rounded-lg bg-stone-100 px-2.5 py-1 text-xs font-semibold text-stone-700 ring-1 ring-inset ring-stone-200">
                        {r.skill}
                        <span className="ml-1.5 font-normal text-stone-400">×{r.weight}</span>
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-5 border-t border-stone-100 pt-4 text-xs text-stone-500">
                  <span className="inline-flex items-center gap-1.5"><Icon name="users" className="h-4 w-4" /> {applicants.length} applicants</span>
                  <span className="inline-flex items-center gap-1.5"><Icon name="star" className="h-4 w-4" /> {job.openings} opening{job.openings > 1 ? 's' : ''}</span>
                  <span className="inline-flex items-center gap-1.5"><Icon name="clock" className="h-4 w-4" /> Posted {job.posted}</span>
                  <span className="ml-auto font-semibold text-stone-700">avg match {avg}%</span>
                </div>

                {top.length > 0 && (
                  <div className="mt-4 rounded-xl bg-stone-50 px-4 py-3">
                    <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-stone-400">Top applicants</p>
                    <div className="mt-2 space-y-1.5">
                      {top.map((c) => (
                        <button key={c.id} onClick={() => go({ screen: 'candidate', id: c.id })} className="flex w-full items-center justify-between text-sm transition hover:text-indigo-700">
                          <span className="font-medium text-stone-800">{c.name}</span>
                          <span className="tnum font-bold text-stone-900">{scoreCandidate(job, c).total}%</span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-5 flex gap-2">
                  <PrimaryButton onClick={() => go({ screen: 'candidates', jobId: job.id })} className="flex-1">
                    View applicants
                  </PrimaryButton>
                  <GhostButton onClick={() => go({ screen: 'upload', jobId: job.id })}>
                    <Icon name="upload" className="h-4 w-4" /> Add CV
                  </GhostButton>
                </div>
              </Card>
            )
          })}
        </div>
      )}

      <Modal open={showForm} onClose={() => setShowForm(false)} title="Create a new job" subtitle="Define what good looks like — TalentLens scores every CV against these requirements." wide>
        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div>
              <label className={labelCls} htmlFor="job-title">Job title *</label>
              <input id="job-title" className={inputCls} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Junior Software Engineer" required />
            </div>
            <div>
              <label className={labelCls} htmlFor="job-dept">Department</label>
              <select id="job-dept" className={inputCls} value={department} onChange={(e) => setDepartment(e.target.value)}>
                {['Engineering', 'People & Culture', 'Marketing', 'Sales', 'Finance', 'Operations'].map((d) => (
                  <option key={d}>{d}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="job-loc">Location</label>
              <input id="job-loc" className={inputCls} value={location} onChange={(e) => setLocation(e.target.value)} />
            </div>
            <div>
              <label className={labelCls} htmlFor="job-type">Employment type</label>
              <select id="job-type" className={inputCls} value={type} onChange={(e) => setType(e.target.value)}>
                {['Full-time', 'Part-time', 'Internship', 'Contract'].map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </div>
            <div>
              <label className={labelCls} htmlFor="job-open">Openings</label>
              <input id="job-open" type="number" min="1" className={inputCls} value={openings} onChange={(e) => setOpenings(e.target.value)} />
            </div>
            <div>
              <label className={labelCls} htmlFor="job-exp">Minimum experience (years)</label>
              <input id="job-exp" type="number" min="0" className={inputCls} value={minExp} onChange={(e) => setMinExp(e.target.value)} />
            </div>
            <div>
              <label className={labelCls} htmlFor="job-salary">Salary range</label>
              <input id="job-salary" className={inputCls} value={salary} onChange={(e) => setSalary(e.target.value)} placeholder="e.g. PKR 80,000 – 120,000 / month" />
            </div>
            <div>
              <label className={labelCls} htmlFor="job-edu">Education required</label>
              <input id="job-edu" className={inputCls} value={education} onChange={(e) => setEducation(e.target.value)} placeholder="e.g. BS Software Engineering" />
            </div>
          </div>

          <div>
            <label className={labelCls} htmlFor="job-desc">Job description</label>
            <textarea id="job-desc" rows={3} className={`${inputCls} resize-none`} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What will this person actually do day to day?" />
          </div>

          <div>
            <label className={labelCls}>Required skills *</label>
            <div className="flex gap-2">
              <input
                className={inputCls}
                value={skillInput}
                onChange={(e) => setSkillInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addSkill() } }}
                placeholder="Type a skill and press Enter"
                list="skill-suggestions"
              />
              <datalist id="skill-suggestions">
                {SKILL_KEYWORDS.map((s) => <option key={s} value={s} />)}
              </datalist>
              <GhostButton onClick={addSkill}>Add</GhostButton>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {requirements.map((r) => (
                <span key={r.skill} className="inline-flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-800 ring-1 ring-inset ring-indigo-200">
                  {r.skill}
                  <select
                    value={r.weight}
                    onChange={(e) => setRequirements(requirements.map((x) => (x.skill === r.skill ? { ...x, weight: parseInt(e.target.value, 10) } : x)))}
                    className="rounded-md border border-indigo-200 bg-white px-1 py-0.5 text-[11px] font-bold text-indigo-700 outline-none"
                    title="Weight — how important is this skill?"
                  >
                    <option value={1}>×1 nice to have</option>
                    <option value={2}>×2 important</option>
                    <option value={3}>×3 must have</option>
                  </select>
                  <button type="button" onClick={() => setRequirements(requirements.filter((x) => x.skill !== r.skill))} className="text-indigo-400 transition hover:text-indigo-700" aria-label={`Remove ${r.skill}`}>
                    <Icon name="x" className="h-3.5 w-3.5" />
                  </button>
                </span>
              ))}
              {requirements.length === 0 && (
                <p className="text-xs text-stone-400">Add at least one skill. Weights decide how much each skill counts in the match score.</p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 border-t border-stone-100 pt-5">
            <GhostButton onClick={() => setShowForm(false)}>Cancel</GhostButton>
            <PrimaryButton type="submit" disabled={!title.trim() || requirements.length === 0}>
              <Icon name="check" className="h-4 w-4" /> Publish job
            </PrimaryButton>
          </div>
        </form>
      </Modal>
    </div>
  )
}
