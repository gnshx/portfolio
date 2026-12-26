# NDS Ganesh · Engineering portfolio

[Production site](https://portfolio-coral-eight-sdxid7lynq.vercel.app)

The homepage is a static Next.js page. The navigation, theme switch and email copy control use client-side React. The initial color scheme follows the system preference, with manual overrides stored in the browser.

Use Node.js 24 and run `npm ci`, then `npm run dev`. Check changes with `npm run lint` and `npm run build`.

Project order, results, education and skills are in `component/content.ts`. The first two projects link to their engineering evidence. Update the highlights in `app/page.tsx` when changing the featured projects.

The globe uses a dot projection of the [Natural Earth land dataset](https://www.naturalearthdata.com/downloads/110m-physical-vectors/110m-land/). Both themes share the same rotating Earth with theme-specific colors and local SVG fallbacks for reduced motion. The globe pauses outside the viewport or when the page is hidden. The pause button controls both the globe and the orbit. Inter and DM Serif Display are served locally under the licenses in `public/fonts`.
