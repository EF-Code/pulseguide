# MyHealth Naija

MyHealth Naija is a React + Vite experience that packages multilingual, culturally relevant health literacy resources for Nigerian communities. It is built with accessibility and low-bandwidth friendliness in mind so that even simple phones can browse trusted advice.

## Getting started
1. Install dependencies once with `npm install` or `npm ci`.
2. Run `npm run dev` and open the printed URL to preview locally.
3. When you are ready to bundle, run `npm run build` and serve the `dist` directory.

The project ships with Tailwind CSS for styling and uses `react-router-dom` to gate sections behind a simple mock auth context.

## Project highlights
- **src/pages/** contains the public landing page plus authenticated areas like `Menu` and `Advice`.
- **src/context/AuthContext.jsx** and `PrivateRoute` keep the authenticated experience separated.
- **public/** holds static assets for the site.
- **vercel.json** and the default Vite config are kept intentionally minimal so Vercel deployments work out of the box.

## Recommended next steps
1. Replace the mock auth context with a production-ready solution if needed.
2. Add real multilingual audio or downloads to `src/data/healthTips.json` as the content set grows.
3. Keep `package.json` metadata in sync with any future publishable package plan.
