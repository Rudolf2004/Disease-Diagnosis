# TropiCare AI - Disease Diagnosis PWA

A mobile-first React/Next.js Progressive Web App for an Artificial Intelligence practical assignment.

The app runs entirely in the browser using TypeScript symptom-matching rules. There is no Python API, Prolog runtime, scikit-learn model, Docker service, or backend install step.

> This is an educational prototype, not a medical device.

## Project Structure

```text
apps/
  web/   Next.js 16 + TypeScript + Tailwind CSS PWA
```

## Run The PWA

From the project root:

```powershell
pnpm install
pnpm dev:web
```

Open `http://localhost:3000`.

Service workers require a production build or HTTPS for reliable testing:

```powershell
pnpm build:web
pnpm --dir apps/web start
```

## How The Diagnosis Works

- The user answers 16 yes-or-no symptom questions.
- The React app scores each disease rule by the percentage of required symptoms present.
- The highest rule match is shown when it reaches at least 50%.
- If no rule is strong enough, the app reports an unknown pattern and recommends professional care.

## Deployment

Deploy `apps/web` to Vercel or another Next.js host.

## Suggested Screenshots For Submission

1. Welcome/installable PWA screen.
2. A symptom question with progress.
3. Assessment result showing local rule matches.
4. Browser Application panel showing the manifest and service worker.
