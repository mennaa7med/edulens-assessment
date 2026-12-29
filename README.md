# EduLens — Student Learning Plan Updater

A responsive, single-page frontend prototype for the EduLens Founding Internship assessment. It demonstrates how a student's learning plan can adapt when their interests, career direction, or weekly availability changes.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Build for production

```bash
npm run build
npm run preview
```

## What is included

- A fictional student profile with skills, interests, career goal, and weekly study hours.
- Three selectable life-update scenarios and an optional free-text note.
- A weekly study-hours slider with validation.
- A simulated plan update with a loading state.
- A before/after comparison, change labels, and short explanations.
- Pin and skip controls for learning steps.
- A weekly-hours estimate and a warning when pinned steps exceed the available time.
- Responsive layouts for desktop and mobile.
- Mock data and deterministic client-side recommendation logic; no backend or paid AI API is required.

## Project structure

```text
src/
  components/     Reusable profile, update, learning-step, and comparison UI
  data/           Fictional student and starting plan
  types/          TypeScript domain types
  utils/          Client-side plan recommendation logic
  App.tsx         Page composition and interaction state
  styles.css      Application styling
```

## Deploy

The project is ready for a static Vite deployment. Import the repository into Vercel or Cloudflare Pages, use `npm run build` as the build command, and set `dist` as the output directory. No environment variables are required.

## Notes and assumptions

- This is a frontend assessment prototype, not a production recommendation engine.
- The scenario rules are intentionally small and transparent so reviewers can inspect why a plan changes.
- The profile and plan reset when the page is refreshed. Persistence and a real recommendation service would be backend integration work.
- The student, skills, and learning recommendations are fictional sample data.

## Suggested next steps for a real product

1. Persist profile changes, pinned steps, skipped suggestions, and plan history through authenticated APIs.
2. Move recommendation rules to a versioned service and return structured change reasons with each recommendation.
3. Add automated tests for recommendation rules, conflicting pinned steps, and schedules that exceed the student's weekly capacity.
