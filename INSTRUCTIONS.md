# Assessment Instructions

**Time limit: 1 hour**

## Setup

1. Fork this repository on GitHub
2. Clone your fork locally:
   ```bash
   git clone <your-fork-url>
   cd task-assessment
   ```
3. Install dependencies:
   ```bash
   pnpm install
   ```
4. Start the dev server:
   ```bash
   pnpm dev
   ```
5. Open http://localhost:3001

## What to do

- Read `SYMPTOMS.md` — these are your bug tickets
- **Reproduce each symptom in the browser before touching code**
- Find the root cause and fix it
- Work through levels in order: Level 1 → Level 2 → Level 3

## How to submit

1. Push all your fixes to your fork
2. Open a Pull Request back to the original repo
3. In your **PR description**, for each bug you fixed write:
   - Which file and line the bug was on
   - What the root cause was — **in your own words**, not just what you changed
   - What you changed to fix it

One commit per bug is ideal but not required.

## Tips

- Read the code before changing anything
- A fix that makes the symptom disappear is not the same as a fix that addresses the root cause
- If you're stuck on a bug, move to the next one and come back
