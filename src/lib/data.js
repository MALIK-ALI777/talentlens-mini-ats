// TalentLens — data layer: seed data, localStorage persistence,
// match-score engine and plain-text CV parsing.

export const STAGES = ['New', 'Screening', 'Interview', 'Shortlisted', 'Rejected']

export const STAGE_STYLE = {
  New: 'bg-stone-100 text-stone-700 ring-stone-200',
  Screening: 'bg-amber-50 text-amber-700 ring-amber-200',
  Interview: 'bg-sky-50 text-sky-700 ring-sky-200',
  Shortlisted: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  Rejected: 'bg-rose-50 text-rose-700 ring-rose-200',
}

export const COMPETENCIES = [
  {
    id: 'technical',
    label: 'Technical skill',
    hint: 'Can they do the work this role actually needs?',
    anchors: {
      1: 'No evidence of the core skills; cannot complete basic tasks.',
      2: 'Knows the basics but needs close guidance on most tasks.',
      3: 'Solid grasp of the core skills; works independently on routine tasks.',
      4: 'Strong, confident skill — solves non-routine problems well.',
      5: 'Exceptional — teaches others, raises the team\u2019s standard.',
    },
  },
  {
    id: 'communication',
    label: 'Communication',
    hint: 'Explains ideas clearly and listens well.',
    anchors: {
      1: 'Hard to follow; misses the point of questions.',
      2: 'Gets the point across, but vague or disorganised.',
      3: 'Clear and organised; answers questions directly.',
      4: 'Very clear; adapts tone to the listener.',
      5: 'Outstanding communicator — persuasive and precise.',
    },
  },
  {
    id: 'problem',
    label: 'Problem solving',
    hint: 'How they think through something new.',
    anchors: {
      1: 'Stuck without a script; no structured approach.',
      2: 'Tries, but jumps to guesses without checking.',
      3: 'Breaks the problem down and reaches a workable answer.',
      4: 'Systematic; weighs options and spots edge cases.',
      5: 'Creative and rigorous — finds the elegant solution.',
    },
  },
  {
    id: 'teamwork',
    label: 'Teamwork',
    hint: 'Works with others and handles disagreement.',
    anchors: {
      1: 'Works alone; dismissive of other views.',
      2: 'Cooperates when asked, but adds little to the group.',
      3: 'Reliable team member; shares credit, meets commitments.',
      4: 'Lifts the team — mentors, mediates, keeps things moving.',
      5: 'A team multiplier — people do their best work around them.',
    },
  },
  {
    id: 'motivation',
    label: 'Role motivation',
    hint: 'Do they want THIS job, or just any job?',
    anchors: {
      1: 'No real interest in the role or the company.',
      2: 'Vague interest; has not looked into the work.',
      3: 'Genuinely interested; knows what the role involves.',
      4: 'Clearly motivated — links their goals to this role.',
      5: 'Deeply motivated — has already thought about the work.',
    },
  },
]

export const SKILL_KEYWORDS = [
  'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python', 'SQL', 'Git',
  'HTML', 'CSS', 'Tailwind CSS', 'Vue.js', 'Angular', 'Java', 'C#',
  'ASP.NET Core', 'Flask', 'Django', 'REST APIs', 'MongoDB', 'MySQL',
  'PostgreSQL', 'Docker', 'AWS', 'Firebase', 'Figma', 'UI Design',
  'Recruitment', 'HRIS', 'Onboarding', 'Payroll', 'MS Excel', 'Communication',
  'Interviewing', 'Sourcing', 'Employer Branding', 'Labour Law', 'Training',
  'Performance Management', 'Data Analysis', 'Power BI', 'Project Management',
]

const uid = () => Math.random().toString(36).slice(2, 9)

export function seedData() {
  const jobs = [
    {
      id: 'job-swe',
      title: 'Junior Software Engineer',
      department: 'Engineering',
      location: 'Lahore · Hybrid',
      type: 'Full-time',
      openings: 2,
      salary: 'PKR 80,000 – 120,000 / month',
      status: 'Open',
      posted: '2026-12-02',
      description:
        'Build and ship features for our web products with the engineering team. You will work in React and Node.js, write tests, and learn our full delivery process — from ticket to production.',
      requirements: [
        { skill: 'JavaScript', weight: 3 },
        { skill: 'React', weight: 3 },
        { skill: 'Node.js', weight: 2 },
        { skill: 'SQL', weight: 2 },
        { skill: 'Git', weight: 1 },
      ],
      minExp: 0,
      education: 'BS Software Engineering / Computer Science (or final year)',
    },
    {
      id: 'job-hr',
      title: 'HR Executive',
      department: 'People & Culture',
      location: 'Lahore · On-site',
      type: 'Full-time',
      openings: 1,
      salary: 'PKR 70,000 – 100,000 / month',
      status: 'Open',
      posted: '2026-12-05',
      description:
        'Own the first steps of hiring: screen applications, coordinate interviews, run onboarding, and keep our HR records clean. You will work directly with hiring managers across all teams.',
      requirements: [
        { skill: 'Recruitment', weight: 3 },
        { skill: 'Communication', weight: 3 },
        { skill: 'HRIS', weight: 2 },
        { skill: 'MS Excel', weight: 2 },
        { skill: 'Onboarding', weight: 1 },
      ],
      minExp: 1,
      education: 'BBA / BS Human Resource Management',
    },
  ]

  const candidates = [
    {
      id: 'cand-ayesha',
      name: 'Ayesha Khan',
      email: 'ayesha.khan@example.com',
      phone: '+92 300 1234567',
      location: 'Lahore',
      jobId: 'job-swe',
      stage: 'Shortlisted',
      appliedAt: '2026-12-03',
      source: 'Company website',
      skills: ['JavaScript', 'React', 'Node.js', 'SQL', 'Git', 'HTML', 'CSS', 'TypeScript'],
      experienceYears: 1,
      education: 'BS Software Engineering, University of Lahore (2022–2026)',
      summary:
        'Final-year software engineering graduate with a strong final-year project (multi-agent AI assistant) and two internships. Built a full-stack app with React and ASP.NET Core, and shipped a JWT-secured REST API during her Texense-style internship.',
      scorecard: {
        interviewer: 'Hiring Manager',
        date: '2026-12-08',
        ratings: { technical: 4, communication: 5, problem: 4, teamwork: 4, motivation: 5 },
        notes: {
          technical: 'Explained her JWT auth project clearly; solid grasp of React hooks.',
          communication: 'Very clear, structured answers.',
          problem: 'Broke the debugging scenario down step by step.',
          teamwork: 'Led her FYP team of three; gave a good example of resolving a disagreement.',
          motivation: 'Has followed our product and can name features she would improve.',
        },
      },
      shortlistReason: 'Strongest technical profile in the pool; interview average 4.4 / 5.',
    },
    {
      id: 'cand-zainab',
      name: 'Zainab Noor',
      email: 'zainab.noor@example.com',
      phone: '+92 321 7654321',
      location: 'Islamabad',
      jobId: 'job-swe',
      stage: 'Shortlisted',
      appliedAt: '2026-12-04',
      source: 'LinkedIn',
      skills: ['JavaScript', 'React', 'Python', 'SQL', 'Git', 'Flask', 'HTML', 'CSS'],
      experienceYears: 2,
      education: 'BS Computer Science, NUST (2020–2024)',
      summary:
        'Two years building internal tools at a Lahore SaaS startup. Strongest on the front end — owns a design-system migration — and has shipped Flask APIs for internal dashboards.',
      scorecard: {
        interviewer: 'HR Admin',
        date: '2026-12-08',
        ratings: { technical: 4, communication: 4, problem: 5, teamwork: 3, motivation: 4 },
        notes: {
          technical: 'Deep React knowledge; lighter on Node.js than the job asks for.',
          communication: 'Clear, but answers ran long on two questions.',
          problem: 'Best answer of the day on the caching scenario.',
          teamwork: 'Good examples, though mostly individual work so far.',
          motivation: 'Wants to move into full-stack work — this role fits.',
        },
      },
      shortlistReason: 'Excellent problem solving (5/5) and a strong React background.',
    },
    {
      id: 'cand-hira',
      name: 'Hira Malik',
      email: 'hira.malik@example.com',
      phone: '+92 333 9876543',
      location: 'Lahore',
      jobId: 'job-swe',
      stage: 'Interview',
      appliedAt: '2026-12-05',
      source: 'Referral',
      skills: ['JavaScript', 'React', 'Node.js', 'Git', 'HTML', 'CSS', 'MongoDB'],
      experienceYears: 0,
      education: 'BS Software Engineering, University of Lahore (2023–2027, final year)',
      summary:
        'Final-year student with a polished portfolio site and two freelance landing pages. No formal work experience yet, but her code samples are clean and she learns fast.',
      scorecard: {
        interviewer: 'Hiring Manager',
        date: '2026-12-09',
        ratings: { technical: 3, communication: 4, problem: 3, teamwork: 4, motivation: 4 },
        notes: {
          technical: 'Good fundamentals; needs support on backend work at first.',
          communication: 'Confident and easy to follow.',
          problem: 'Took the long way round on the sorting question, but got there.',
          teamwork: 'Active in university societies; strong peer feedback.',
          motivation: 'Genuinely excited about the product — asked smart questions.',
        },
      },
    },
    {
      id: 'cand-bilal',
      name: 'Bilal Ahmed',
      email: 'bilal.ahmed@example.com',
      phone: '+92 345 2223344',
      location: 'Karachi',
      jobId: 'job-swe',
      stage: 'Interview',
      appliedAt: '2026-12-06',
      source: 'Job board',
      skills: ['JavaScript', 'Vue.js', 'Node.js', 'SQL', 'Git', 'Docker'],
      experienceYears: 1,
      education: 'BS Computer Science, IBA Karachi (2021–2025)',
      summary:
        'One year at a Karachi fintech, mostly Vue.js on the front end and Node.js services. Strong on tooling (Docker, CI) and picks up new frameworks quickly.',
      scorecard: null,
    },
    {
      id: 'cand-fatima',
      name: 'Fatima Zahra',
      email: 'fatima.zahra@example.com',
      phone: '+92 311 5566778',
      location: 'Lahore',
      jobId: 'job-hr',
      stage: 'Screening',
      appliedAt: '2026-12-07',
      source: 'Company website',
      skills: ['Recruitment', 'Communication', 'MS Excel', 'Onboarding', 'Interviewing'],
      experienceYears: 1,
      education: 'BBA (HRM), University of the Punjab (2021–2025)',
      summary:
        'A year supporting recruitment at a Lahore textile group — screened 200+ CVs a month, scheduled interviews, and ran onboarding for new joiners. Comfortable with Excel trackers; no HRIS experience yet.',
    },
    {
      id: 'cand-usman',
      name: 'Usman Tariq',
      email: 'usman.tariq@example.com',
      phone: '+92 302 4455667',
      location: 'Rawalpindi',
      jobId: 'job-swe',
      stage: 'New',
      appliedAt: '2026-12-09',
      source: 'LinkedIn',
      skills: ['JavaScript', 'React', 'HTML', 'CSS', 'Git'],
      experienceYears: 0,
      education: 'BS Software Engineering, COMSATS (2022–2026)',
      summary:
        'Recent graduate. Coursework and personal projects only — a React expense tracker and a weather app. Needs screening for depth of JavaScript knowledge.',
    },
    {
      id: 'cand-sana',
      name: 'Sana Iqbal',
      email: 'sana.iqbal@example.com',
      phone: '+92 312 8899001',
      location: 'Lahore',
      jobId: 'job-hr',
      stage: 'New',
      appliedAt: '2026-12-09',
      source: 'Job board',
      skills: ['Communication', 'MS Excel', 'Training', 'Data Analysis'],
      experienceYears: 2,
      education: 'BS Human Resource Management, UMT (2020–2024)',
      summary:
        'Two years in L&D at a bank — ran onboarding sessions and tracked training completion in Excel. Lighter on end-to-end recruitment than the role needs.',
    },
    {
      id: 'cand-ali',
      name: 'Ali Raza',
      email: 'ali.raza@example.com',
      phone: '+92 300 1122334',
      location: 'Multan',
      jobId: 'job-swe',
      stage: 'Rejected',
      appliedAt: '2026-12-04',
      source: 'Company website',
      skills: ['HTML', 'CSS', 'Python'],
      experienceYears: 0,
      education: 'BSc Mathematics, BZU Multan (2021–2025)',
      summary:
        'No JavaScript or React experience and no software projects. Background is mathematics with a short Python course. Not a fit for this engineering role.',
      rejectReason: 'Missing all core requirements (JavaScript, React, Node.js) and no relevant projects.',
    },
  ]

  return { jobs, candidates, activity: seedActivity() }
}

function seedActivity() {
  return [
    { id: uid(), at: '2026-12-09 14:20', text: 'Usman Tariq applied for Junior Software Engineer', kind: 'apply' },
    { id: uid(), at: '2026-12-09 14:20', text: 'Sana Iqbal applied for HR Executive', kind: 'apply' },
    { id: uid(), at: '2026-12-09 11:05', text: 'Hira Malik interviewed — scorecard saved (3.6 / 5)', kind: 'interview' },
    { id: uid(), at: '2026-12-08 16:40', text: 'Ayesha Khan shortlisted for Junior Software Engineer', kind: 'shortlist' },
    { id: uid(), at: '2026-12-08 16:40', text: 'Zainab Noor shortlisted for Junior Software Engineer', kind: 'shortlist' },
    { id: uid(), at: '2026-12-08 10:15', text: 'Ayesha Khan interviewed — scorecard saved (4.4 / 5)', kind: 'interview' },
    { id: uid(), at: '2026-12-07 09:30', text: 'Fatima Zahra moved to Screening', kind: 'stage' },
    { id: uid(), at: '2026-12-04 13:00', text: 'Ali Raza rejected — missing core requirements', kind: 'reject' },
  ]
}

// ---- Match scoring -------------------------------------------------------

export function scoreCandidate(job, candidate) {
  const totalWeight = job.requirements.reduce((s, r) => s + r.weight, 0) || 1
  const matchedWeight = job.requirements.reduce(
    (s, r) => (candidate.skills.includes(r.skill) ? s + r.weight : s),
    0,
  )
  const skillScore = (matchedWeight / totalWeight) * 60

  let expScore = 0
  if (job.minExp <= 0) expScore = candidate.experienceYears >= 1 ? 25 : 20
  else if (candidate.experienceYears >= job.minExp) expScore = 25
  else expScore = Math.max(0, (candidate.experienceYears / job.minExp) * 25)

  const degree = /b\.?s|bba|b\.?a|m\.?s|mba|b\.?com|b\.?e/i.test(candidate.education || '')
  const eduScore = degree ? 15 : 8

  const breakdown = job.requirements.map((r) => ({
    skill: r.skill,
    weight: r.weight,
    matched: candidate.skills.includes(r.skill),
  }))

  return {
    total: Math.round(skillScore + expScore + eduScore),
    skill: Math.round(skillScore),
    experience: Math.round(expScore),
    education: eduScore,
    breakdown,
  }
}

export function scoreLabel(score) {
  if (score >= 85) return { label: 'Excellent match', tone: 'text-emerald-700 bg-emerald-50 ring-emerald-200' }
  if (score >= 70) return { label: 'Strong match', tone: 'text-emerald-700 bg-emerald-50 ring-emerald-200' }
  if (score >= 55) return { label: 'Good match', tone: 'text-sky-700 bg-sky-50 ring-sky-200' }
  if (score >= 40) return { label: 'Partial match', tone: 'text-amber-700 bg-amber-50 ring-amber-200' }
  return { label: 'Weak match', tone: 'text-rose-700 bg-rose-50 ring-rose-200' }
}

// ---- Bias guard ----------------------------------------------------------

export function biasCheck(ratings) {
  const values = COMPETENCIES.map((c) => ratings[c.id]).filter((v) => typeof v === 'number')
  const flags = []
  if (values.length < COMPETENCIES.length) return flags
  const min = Math.min(...values)
  const max = Math.max(...values)
  const avg = values.reduce((a, b) => a + b, 0) / values.length
  const first = ratings[COMPETENCIES[0].id]

  if (values.every((v) => v === values[0])) {
    flags.push({
      type: 'halo',
      title: 'Identical ratings on every competency',
      body: 'Giving the same score to all five competencies is a classic sign of the halo effect — one strong (or weak) impression colouring every judgement — or of central tendency. Re-read each anchored scale and score each competency on its own evidence.',
    })
  } else if (max - min <= 1) {
    flags.push({
      type: 'central',
      title: 'Ratings bunched within one point',
      body: 'All scores sit within a single point. This is central tendency: playing safe in the middle instead of distinguishing real strengths from real gaps. Use the full 1–5 scale — the anchors describe what each level actually looks like.',
    })
  }
  if (first - avg >= 1.2 && first >= 4) {
    flags.push({
      type: 'halo',
      title: 'First impression much higher than the rest',
      body: `Technical skill scored ${first}/5 while the other competencies average ${avg.toFixed(1)}. One standout first answer can create a halo that lifts everything after it. Check the later scores against their own evidence, not the opening impression.`,
    })
  }
  return flags
}

export function scorecardAverage(ratings) {
  const values = COMPETENCIES.map((c) => ratings[c.id]).filter((v) => typeof v === 'number')
  if (!values.length) return 0
  return values.reduce((a, b) => a + b, 0) / values.length
}

// ---- Plain-text CV parsing -----------------------------------------------

export function parseCV(text) {
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean)
  const emailMatch = text.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/i)
  const phoneMatch = text.match(/(\+?\d[\d\s-]{8,14}\d)/)
  const expMatches = [...text.matchAll(/(\d+)\+?\s*(?:years?|yrs?)\b/gi)].map((m) => parseInt(m[1], 10))
  const experienceYears = expMatches.length ? Math.max(...expMatches) : 0

  const nameLine = lines.find((l) => /^[A-Za-z][A-Za-z .'-]{2,40}$/.test(l) && !/resume|cv|curriculum|profile|contact|email|phone|education|experience|skills/i.test(l)) || ''

  const skills = SKILL_KEYWORDS.filter((s) => {
    const re = new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i')
    return re.test(text)
  })

  const eduLine =
    lines.find((l) => /(B\.?S|BBA|B\.?A|M\.?S|MBA|B\.?Com|Intermediate|Matric|HSSC|SSC)/i.test(l)) || ''

  return {
    name: nameLine,
    email: emailMatch ? emailMatch[0] : '',
    phone: phoneMatch ? phoneMatch[0].replace(/\s+/g, ' ').trim() : '',
    skills,
    experienceYears,
    education: eduLine,
    summary: lines.slice(0, 12).join(' ').slice(0, 420),
    raw: text,
  }
}

// ---- Store ---------------------------------------------------------------

const KEY = 'talentlens_data_v1'

export function loadData() {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const parsed = JSON.parse(raw)
      if (parsed && Array.isArray(parsed.jobs) && Array.isArray(parsed.candidates)) return parsed
    }
  } catch {
    // fall through to seed
  }
  const seeded = seedData()
  localStorage.setItem(KEY, JSON.stringify(seeded))
  return seeded
}

export function saveData(data) {
  localStorage.setItem(KEY, JSON.stringify(data))
}

export function resetData() {
  const seeded = seedData()
  localStorage.setItem(KEY, JSON.stringify(seeded))
  return seeded
}

export function newId(prefix) {
  return `${prefix}-${uid()}`
}
