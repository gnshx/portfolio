# NDS Ganesh · Engineering portfolio

Next.js portfolio featuring distributed systems, applied AI, and product engineering. The homepage and case studies are prerendered. The archive is searchable and supports role filters.

## Local development

Use Node.js 22 and run `npm ci`, then `npm run dev`.

Run `npm run lint`, `npm run test:unit`, `npm run build`, and `npm run typecheck`. To run browser and axe checks, install Chromium with `npx playwright install chromium` and run `npm run test:e2e`.

Project data lives in `content/projects.ts` and `content/archive.ts`. See [the evidence manifest](docs/evidence.md) for source commits and interpretation of reported metrics.
