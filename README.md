# Campus2Corporate AI

Campus2Corporate AI is a **Generative AI–powered industry simulation** for students. It models a software company: sprint planning, stakeholder chat, Kanban execution, submissions, structured AI reviews, and an **industry readiness** scorecard—bridging academic learning and product-team reality.

## Stack

- **Next.js 15** (App Router, TypeScript, Turbopack dev)
- **Tailwind CSS v4** + custom glass / gradient theme
- **Framer Motion** for landing and dashboard micro-interactions
- **Firebase Authentication** + **Cloud Firestore**
- **Google Gemini** (`@google/generative-ai`) via **Next.js Route Handlers**
- **Recharts** for readiness analytics
- **Vercel**-ready (`vercel.json` headers)

## Getting started

### 1. Install dependencies

```bash
npm install
```

### 2. Environment variables

Copy `.env.example` to `.env.local` and fill in values:

```bash
cp .env.example .env.local
```

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_FIREBASE_*` | Firebase Web SDK (Auth + Firestore client) |
| `GEMINI_API_KEY` | Server-side Gemini access from `/api/ai/*` routes |
| `GEMINI_MODEL` (optional) | Defaults to `gemini-2.0-flash` |

### 3. Firebase setup

1. Create a Firebase project at [https://console.firebase.google.com](https://console.firebase.google.com).
2. Enable **Authentication** → Sign-in methods: **Email/Password** and **Google** (optional but supported in the UI).
3. Enable **Firestore** in Native mode.
4. Register a **Web app** and copy config into `NEXT_PUBLIC_FIREBASE_*` keys.
5. Deploy security rules (sample included):

   ```bash
   npm install -g firebase-tools
   firebase login
   firebase init firestore   # select existing project, use firestore.rules in repo
   firebase deploy --only firestore:rules
   ```

The provided `firestore.rules` restrict `users/{uid}` and `simulations` (plus `messages` subcollections) to the signed-in owner.

### 4. Gemini setup

1. Open [https://aistudio.google.com/apikey](https://aistudio.google.com/apikey).
2. Create an API key and set `GEMINI_API_KEY` in `.env.local` (never expose as `NEXT_PUBLIC_`).

### 5. Run locally

```bash
npm run dev
```

Visit `http://localhost:3000` for the marketing site. Sign up, then open `/dashboard` to run the simulation loop.

### 6. Production build

```bash
npm run build
npm start
```

## Deploying to Vercel

1. Push the repository to GitHub/GitLab/Bitbucket.
2. Import the project in [Vercel](https://vercel.com) as a Next.js app.
3. Add the same environment variables in **Project Settings → Environment Variables** (Production + Preview).
4. Deploy. `GEMINI_API_KEY` must only exist on the server; keep all `NEXT_PUBLIC_*` values aligned with your Firebase web app.

## Product flow

1. **Landing** (`/`) — marketing story, workflow, testimonials.
2. **Auth** (`/login`, `/signup`) — Firebase email/password + Google popup.
3. **Dashboard** (`/dashboard`) — profile, sprint snapshot, deep links.
4. **Simulation** (`/dashboard/role`) — pick role → Gemini generates company + backlog → kickoff stakeholder messages.
5. **Board** (`/dashboard/tasks`) — Kanban lanes with drag-and-drop and quick actions.
6. **Stakeholders** (`/dashboard/chat`) — persona-conditioned Gemini chat persisted to Firestore.
7. **Submit** (`/dashboard/submit`) — GitHub link + narrative → Gemini structured review.
8. **Report** (`/dashboard/report`) — radar chart + dimensional scores from Gemini.

## API routes

| Route | Description |
| --- | --- |
| `POST /api/ai/generate` | Body: `{ "role": "Web Developer" }` → company + sprint JSON |
| `POST /api/ai/kickoff` | Seeds manager/client/reviewer opening messages |
| `POST /api/ai/chat` | Persona chat continuation |
| `POST /api/ai/review` | Submission review JSON |
| `POST /api/ai/report` | Readiness scoring JSON |

## Folder structure (high level)

```
src/
  app/                 # App Router pages + API routes
  components/          # UI + landing + dashboard shell
  context/             # Auth provider
  hooks/               # Simulation, chat, notifications hooks
  lib/
    firebase/          # Client SDK bootstrap
    firestore/         # Typed Firestore helpers
    gemini/            # Server prompts + JSON helpers
  types/               # Shared TypeScript contracts
```

## Notes

- API routes run on **Node.js** (`export const runtime = "nodejs"`) for the Gemini SDK.
- Regenerating a simulation **deletes** the previous Firestore simulation (including chat messages) and clears the user pointer—intended for iterative hackathon demos.
- Tune prompts in `src/lib/gemini/prompts.ts` to match your curriculum or judging rubric.

## License

MIT — use freely for education, demos, and hackathons.
