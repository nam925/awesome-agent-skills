# Tokenometer launch site

Scroll-driven 3D launch page for Tokenometer, built from `SPEC.md`.
Vite + TypeScript, Three.js (all geometry and shaders in code), GSAP ScrollTrigger, Lenis.

## Run it

```bash
npm install
npx playwright install chromium firefox webkit   # once, for tests and poster rendering
npm run dev          # http://localhost:5173 (waitlist API served by Vite middleware)
npm run build        # production build in dist/
npm run preview      # http://localhost:4173 (gzip on, like a real host)
```

## Tests

```bash
npm run test:unit    # Vitest: validation, glow ramp, scene state, API handler
npm run test:e2e     # Playwright: builds the test bundle and runs 7 projects
```

Projects: `desktop-chromium`, `tablet`, `mobile-chromium` (Pixel 7), `mobile-webkit` (iPhone 14),
`firefox` (smoke), `reduced-motion`, `no-webgl`. Reports land in `reports/`.

## Useful scripts

- `npm run posters`: re-render the poster stills in `public/poster/` from the live scene (needs `npm run dev` running).
- `node scripts/measure-fcp.ts` (with `npm run preview` running): FCP/LCP and long tasks under Lighthouse's mobile throttling; `DESKTOP=1` for desktop.
- `?quality=mobile|desktop` forces a scene tier; `?nowebgl` forces the stills fallback.

## Waitlist storage

`api/waitlist.ts` is a Vercel Function. It uses an in-memory store unless
`UPSTASH_REDIS_REST_URL` + `UPSTASH_REDIS_REST_TOKEN` (or Vercel KV's `KV_REST_API_URL` +
`KV_REST_API_TOKEN`) are set. Which store to use in production is still an open decision (SPEC §10).
