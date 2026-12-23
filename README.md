# GYK React App

Use Node.js 22.22.2+ (22.x), 24.15+ (24.x), or 26+ with npm.

- `npm ci` installs the locked dependencies.
- `npm start` starts Vite. Open `/Gyk-React-App/` on the printed local URL.
- `npm test` runs the Vitest routing tests once.
- `npm run build` writes the production site to `build/`.
- `npm run preview` serves that build locally.

## GitHub Pages

`npm run deploy` builds and publishes `build/` to the `gh-pages` branch.
The Vite base path is also the React Router basename. Change it in
`vite.config.mjs` if the project URL changes. As with other BrowserRouter
apps on GitHub Pages, directly loading a nested URL requires a server-side
SPA fallback; use the project root and in-app navigation on Pages.
