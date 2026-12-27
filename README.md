# Anna Workout Tracker

A mobile-first training app for Anna, inspired by Ladder’s weekly team structure. It runs entirely in the browser, stores every log on the phone, and can be added to the iPhone Home Screen as a PWA.

Live site: [https://gabekoenig.github.io/Anna-Workout-Tracker/](https://gabekoenig.github.io/Anna-Workout-Tracker/)

## What it does

- Four switchable programs: Prenatal Strength & Mobility (default), Strength & Muscle, Pilates / Core / Low-Impact, and Strength + Half Marathon Prep
- A 4-week plan for each program, with a weekly strip so today’s session is obvious
- Home and Gym modes, plus per-exercise swaps and alternates. Home is tailored to bands, one 50 lb dumbbell, a pair of 10 lb dumbbells, a foam roller, a sturdy chair, and a mat. Gym is tailored to the Orem Rec Center.
- Set logging with weight, reps, last-time comparisons, rest timer, PRs, and exercise history
- Progress calendar, weekly streak, and a configurable weekly goal
- JSON export and import so history can be backed up or moved to another device

Workout history stays in the browser (`localStorage`). Nothing is sent to a server.

## Local development

```bash
npm install
npm run dev
```

The app is built with Vite, React, and TypeScript. The production base path is `/Anna-Workout-Tracker/`, so local preview uses:

```bash
npm run build
npm run preview
```

Then open `http://127.0.0.1:4173/Anna-Workout-Tracker/`.

## GitHub Pages deploy

Pushes to `main` run `.github/workflows/deploy.yml`. That workflow builds the static site and publishes `dist/` with GitHub’s official Pages actions:

- `actions/configure-pages`
- `actions/upload-pages-artifact`
- `actions/deploy-pages`

In the repository settings, Pages should use **GitHub Actions** as the source. After the first successful deploy, the app is available at the live URL above.

On iPhone, open that URL in Safari, tap Share, then **Add to Home Screen**. The service worker caches the app shell so later visits can open offline.
