# PathPilot Client

React + Vite + Tailwind + Recharts frontend for PathPilot.

## Run

```bash
npm install
cp .env.example .env
npm run dev
```

Open http://localhost:5173

## Two modes

`VITE_USE_MOCK=true` (default): the app runs fully in the browser. A demo backend in `src/lib/mock.js` stores data in localStorage, so every screen works with no server. Demo course content is Python.

`VITE_USE_MOCK=false`: the app calls your Express API at `VITE_API_URL` (default `http://localhost:5000/api`). Send the JWT as `Authorization: Bearer <token>`.

## Try the demo

1. Register as a **teacher**, click New course, use an example prompt, approve lessons in the Review tab, then Publish.
2. Log out. Register two **students** and take the diagnostic with different answers.
3. Open the course as each student. Paths, locked topics and module order differ.
4. Try the adaptive quiz, the tutor, and "Customize your space".
5. Back as the teacher, open the Students tab for the heatmap and risk predictions.

## API contract (what the backend must implement)

| Method | Path | Notes |
|---|---|---|
| POST | /auth/register, /auth/login | returns `{ token, user }` |
| GET | /auth/me | `{ user }` including `dna` |
| GET / POST | /diagnostic | questions; POST `{ answers, prefs }` returns `{ dna }` |
| GET / POST | /courses | list; POST `{ prompt }` returns `{ course }` (AI-generated config) |
| GET / PATCH | /courses/:id | PATCH `{ published }` |
| POST | /courses/:id/modules | teacher, `{ prompt }` returns `{ added }` |
| PATCH | /courses/:id/topics/:topicId | `{ lesson, approved }` |
| GET / POST | /courses/:id/materials | multipart `file`, PDF text extraction + RAG index |
| GET | /courses/:id/space | personalized topics, mastery, locks, module order |
| POST | /courses/:id/space/modules | student-only module |
| POST | /courses/:id/quiz/next, /quiz/submit | server grades answers and steers difficulty |
| POST | /courses/:id/tutor | `{ question, lang, code? }` returns `{ answer, sources }` |
| GET | /analytics?courseId= | student mastery and risk, or teacher heatmap |

## Safe rendering

AI output is never rendered as HTML or code. A course is a JSON config, and `src/components/ModuleRenderer.jsx` only renders module types in its whitelist (`flashcards`, `playground`, `mocktest`, `visual`, `notes`, `progress`). Unknown or malformed modules are skipped. To add a module type, build the component and register it there.
