# Career Pathfinder — Module 2: Aptitude Test

A standalone aptitude test for children  aged 9–11. Tests 7 natural strength areas and produces a visual profile with career suggestions.

## What it tests
- Words & Communication
- Numbers & Logic
- Visual & Spatial
- Creative Thinking
- People & Caring
- Practical & Hands-on
- Planning & Organisation

## Results include
- Top 3 strengths highlighted
- Radar chart (strengths shape)
- Bar chart (all scores)
- Career suggestions matched to top dimensions

---

## Deploy to Vercel (same as Module 1)

### Step 1 — Push to GitHub
1. Create a new repo at https://github.com/new — name it e.g. `aptitude-test`
2. Upload all files from this folder into the repo

### Step 2 — Deploy on Vercel
1. Go to https://vercel.com → Add New Project
2. Select your `aptitude-test` repo
3. No environment variables needed — this module has no API calls
4. Click Deploy

Live in ~60 seconds.

---

## Run locally
```
npm install
npm run dev
```
Open http://localhost:3000

---

## Connecting to Module 1 later
When combining into the full app, Module 2 reads `window.MODULE1_PROFILE` (set by Module 1) to personalise the intro with the child's name. It saves its output as `window.MODULE2_APTITUDE` for Module 3 to read.
