# Project rules: Cinematic wedding invitation (React + Vite static site, GSAP)

Follow the production-web-builder standards. The owner is not a programmer: you are responsible for security and quality by default.

## What this is

- A static, single-page wedding invitation. No backend, no database, no user data stored.
- RSVP is composed client-side into a WhatsApp message (`src/lib/rsvp.js`, `src/lib/links.js`).
- All wedding details live in `src/config/wedding.js` — never hardcode names, dates or venues in components.

## Security (never break)

- No secrets anywhere: everything in this repo ships to the browser. If a feature needs a key
  (email, form storage, AI), add a serverless function and validate + rate-limit there.
- Security headers live in `security-headers.js`, `vercel.json` and `public/_headers` — keep all three identical
  (a test enforces it). The CSP is strict (`script-src 'self'`, `style-src 'self'`): no inline `<script>`/`<style>`
  tags or `style="..."` attributes in HTML files; React `style={}` props and GSAP are fine.
- No `dangerouslySetInnerHTML`, `innerHTML` or `eval`. Every outbound URL value is `encodeURIComponent`-ed.
- External links: `target="_blank"` always with `rel="noopener noreferrer"` (use `openExternal`).

## Code

- One component per scene in `src/components/<Scene>/`; shared UI in `components/ui`, logic in `lib/`, hooks in `hooks/`.
- Pure logic goes in `src/lib` with tests in `tests/`. Files ≤ 300 lines.
- Animation: GSAP + ScrollTrigger via `src/lib/motion.js`. Always respect `prefers-reduced-motion`.
- Photos live in `public/assets/` with a `-640` (portrait) or `-960` (landscape) smaller copy for phones.
- New npm package? Ask first and explain why; verify it is real and popular.

## Workflow

- Smallest change that solves the task. Run `npm run lint && npm test && npm run build` after changes.
- Check mobile (390×844) first, then desktop. No horizontal scrolling.
- Never weaken a test or remove a check to make an error go away.
