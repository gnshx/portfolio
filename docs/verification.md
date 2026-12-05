# Portfolio V2 verification

The production build was tested on Gojo on 5 December 2026 using Node.js 22.23.3, Next.js 16.5.0, Chromium 159 and Lighthouse 13.7.0.

- Lint, TypeScript and the production build passed.
- Both unit tests and all 13 Playwright tests passed. The browser checks covered navigation, keyboard skip link, search and role filtering, three PDF downloads, six static case studies, and horizontal overflow checks at 320, 375, 768, 1024 and 1440 pixels.
- Axe reported zero violations for the tested WCAG 2.0/2.1 A and AA rules on all 11 pages. Automated accessibility testing covers a subset of WCAG criteria.
- The npm audit reported zero known vulnerabilities after dependency updates.
- All six pinned GitHub evidence links returned HTTP 200. All 36 archived repositories were reviewed from public GitHub clones. The Gemma public presentation resolved, and the CodePulse landing page returned HTTP 200 in the initial check.

## Lighthouse

Each result is a synthetic run against a local production server, using Lighthouse's default mobile or desktop preset. Deployment, device and network conditions can produce different results.

| Page | Preset | Performance | Accessibility | Best practices | SEO |
| --- | --- | ---: | ---: | ---: | ---: |
| Homepage | mobile | 100 | 100 | 100 | 100 |
| Homepage | desktop | 100 | 100 | 100 | 100 |
| FairLab case study | mobile | 100 | 100 | 100 | 100 |
| FairLab case study | desktop | 100 | 100 | 100 | 100 |
| Project archive | mobile | 100 | 100 | 100 | 100 |
| Project archive | desktop | 100 | 100 | 100 | 100 |

## Before and after

The baseline was built from `da7fba1`, the main branch at the start of the redesign. Both versions were captured from local production builds.

| Viewport | Main branch | Portfolio V2 |
| --- | --- | --- |
| 1440 × 1200 | [Before](screenshots/before-1440.webp) | [After](screenshots/after-1440.webp) |
| 375 × 1200 | [Before](screenshots/before-375.webp) | [After](screenshots/after-375.webp) |

## Review notes

The résumé hub uses the available SWE, SDE internship and general engineering PDFs. Separate versions for Full Stack, AI/ML and GenAI would require source documents. Case studies limit attribution to what the available materials establish. The portfolio reproduces documented results and evaluation scope from the project sources. It does not rerun the underlying ML, scheduling or hackathon benchmarks. CodePulse account-only flows were outside the public demo check.

The feature branch is open for manual review. The main branch and production deployment are retained until that review.
