# TalentLens — Mini ATS

A working **mini Applicant Tracking System** built for the Human Resource Management
semester project (BS Software Engineering, 7th semester, University of Lahore).

TalentLens solves a real HR problem: HR teams read hundreds of CVs by hand, and
unstructured interviews let rater errors — the **halo effect**, **affinity bias** and
**central tendency** — creep into hiring decisions.

## What it does

- **Dashboard** — open roles, total applicants, average match score, shortlist rate,
  hiring-pipeline funnel, recent activity, and the top candidates right now.
- **Jobs** — create a role with weighted required skills (×1 nice-to-have, ×2
  important, ×3 must-have). Every CV is scored against those requirements.
- **Candidates** — search, filter by stage and job, sort by match score. Each
  candidate shows a match-score ring and a clear match label (Excellent / Strong /
  Good / Partial / Weak).
- **Candidate profile** — parsed CV summary (skills, experience, education), a
  transparent score breakdown (skills 60% / experience 25% / education 15%),
  requirement-by-requirement match, and the interview record.
- **CV upload** — drop in a `.txt` CV or paste CV text. TalentLens extracts the name,
  email, phone, skills, experience and education, scores the candidate against the
  selected job, and shows exactly what is missing. Candidates can also be added
  manually.
- **Structured interview scorecard** — the same five anchored competencies for every
  candidate (Technical skill, Communication, Problem solving, Teamwork, Role
  motivation), rated 1–5 with a written anchor for each level, plus evidence notes.
- **Bias guard** — the scorecard is checked live as you score. It flags identical
  ratings on every competency, ratings bunched within one point (central tendency),
  and a first-impression score far above the rest (halo effect), and explains what to
  do about each one.
- **Shortlist / reject** — both actions record a job-related reason, so every decision
  can be explained later. The shortlist view ranks finalists by match score with
  their interview average beside each one.

## HRM concepts covered

Recruitment & selection, structured interviews, and rater bias (halo effect,
central tendency, affinity bias). The app keeps a human in charge of every final
decision — scores are a screening aid, never a verdict.

## Demo login

| Role | Email | Password |
| --- | --- | --- |
| HR Admin | `hr@talentlens.app` | `demo1234` |
| Hiring Manager | `manager@talentlens.app` | `demo1234` |

Click a demo account on the login screen to fill it in automatically.

Demo data (2 jobs, 8 candidates, some already interviewed) is seeded on first load
and stored in the browser's `localStorage` — nothing leaves the device. Use
**Reset demo data** in the sidebar to restore the seed data at any time.

## Tech stack

React 18 + Vite 6 + Tailwind CSS 4. No backend — the prototype stores its data in
`localStorage`, which keeps the live demo self-contained.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173) and sign in with a
demo account above.

To build the production bundle:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  main.jsx            Entry point
  App.jsx             Auth, sidebar shell, routing, app state
  index.css           Tailwind + theme (Inter, warm neutrals, indigo accent)
  lib/data.js         Seed data, match-score engine, bias guard, CV parser, store
  components/ui.jsx   Icons, score ring, stage pills, cards, modal, buttons
  screens/
    Login.jsx         Split-layout login with demo accounts
    Dashboard.jsx     Stats, pipeline, open roles, activity, top candidates
    Jobs.jsx          Job list + create-job form
    Candidates.jsx    Search / filter / sort candidate list
    CandidateDetail.jsx  Profile, score breakdown, stage / shortlist / reject
    UploadCV.jsx      File + paste CV upload, parse preview, manual add
    Scorecard.jsx     Structured interview + live bias guard
    Shortlist.jsx     Ranked finalists with interview averages
```

## Presentation

Live demo during the HRM presentation, 15–17 December 2026. Presented by
**Malik Ali Hassan**, BS Software Engineering, University of Lahore.
