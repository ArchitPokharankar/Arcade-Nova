# Arcade Nova

A fictional gaming discovery dashboard with a soft lavender glassmorphism theme, original local vector artwork, featured-game slideshow, genre filters, instant search, trending games and a personal library stored in the browser.

## Run locally

Requires Node.js 18 or newer. In the project folder:

```sh
npm install
npm run dev
```

Open http://localhost:5173 in your browser. `npm start` also works.

No external packages, API keys, databases or backend configuration are required. All game names, ratings and descriptions are fictional demo content. This is a discovery/catalog app, not a service that launches games.

## Project checks

```sh
npm run lint
npm test
npm run build
```

The lint script checks JavaScript syntax and basic style rules; tests use Node's built-in test runner. Build validates local assets and produces a static website in `dist/`. No GitHub Actions workflow is included.
