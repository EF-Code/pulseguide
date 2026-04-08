# PulseGuide AI

PulseGuide AI is a conversational health advisor built with React + Vite. It surfaces English-first self-care nudges, reminders, and safety cues across hydration, movement, nutrition, stress, sleep, and prevention so people can stay on top of everyday routines without jargon.

## Getting started
1. Install dependencies with `npm install` (or `npm ci` if you want reproducible installs).
2. Run `npm run dev` and open the local URL to preview the app.
3. `npm run build` produces the production-ready assets in `dist`, ready for hosting on Vercel or any static CDN.

## Structure notes
- `src/pages` holds the routed views. `Landing` now frames PulseGuide AI, `Menu` lists the focus areas, and `Advice` renders the curated tip sets with clinician guidance cues.
- `src/context/AuthContext.jsx` maintains a simple mock auth store; the `register` helper currently maps to `login` for the demo.
- `src/data/healthTips.json` stores each focus area with a `summary`, an array of `tips`, and a `whenToSeeDoctor` note so the Advice view can stay English-only and structure-friendly.
- `src/components` contain the shared header, footer, and layout used across pages.

## Next steps
1. Replace the mock auth with a proper provider or integrate WebAuthn for real users.
2. Swap in real AI responses or connect to a semantic search backend if you want dynamic content.
3. Create unit or integration tests for the navigation flows and data-driven rendering (e.g., verifying `Advice` shows the right tip set per category).
