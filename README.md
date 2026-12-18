# Xavier · Freelance Full Stack Developer

[Live portfolio](https://xavier-portfolio-beta.vercel.app/)

An English-language portfolio for prospective clients. The homepage pairs an interactive chrome sculpture series with project walkthroughs, development expertise and contact links.

## Features

- Four statically generated case studies with source links, local build screenshots and next-project navigation
- Responsive glass navigation, keyboard focus styles and reduced-motion support
- GSAP ScrollTrigger reveals, Lenis desktop scrolling and native touch scrolling
- Local imagery, optimized WebP delivery through next/image and self-hosted Geist through next/font
- Page metadata, social cards, XML sitemap, robots.txt, an original favicon and a custom 404 page

## Development

Use Node.js 24 LTS and npm. No database, API keys or local environment file are required.

```sh
npm ci
npm run dev
```

Open [localhost:3000](http://localhost:3000). Run each check from the repository root.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Next.js in development mode |
| `npm run typecheck` | Generate route types and check strict TypeScript |
| `npm run build` | Compile the production app and generate static routes |
| `npm start` | Serve the production build locally |

## Project structure

| Location | Responsibility |
| --- | --- |
| `app/` | Next.js App Router, layouts, homepage, metadata and Tailwind CSS v4 styles |
| `app/work/[slug]/page.tsx` | Shared case study template and route metadata |
| `components/` | Navigation, sculpture controls, expertise accordion and shared links |
| `lib/content.ts` | Profile, contact links, project data and image references |
| `lib/motion.ts` | Lazily loaded GSAP, ScrollTrigger and Lenis setup and cleanup |
| `public/images/` | Photography, chrome sculptures and project screenshots |

The app uses React, TypeScript and Lucide React. Server Components render content. Interactive components handle navigation state, the artwork selector, disclosures and motion.

## Editing and publishing

Replace `public/images/personal/portrait.webp` and `public/images/personal/workspace.webp` and update their alt descriptions in `lib/content.ts`. See [ASSETS.md](ASSETS.md) for export dimensions and attribution.

Set `site.email` and `site.upwork` in `lib/content.ts` to publish additional contact methods. Use a plain email address and a full HTTPS Upwork profile URL. Empty values hide those links. Only add a project’s optional `live` URL after checking the public demo.

On Vercel, use the Next.js preset, repository root and default build settings. The site reads the Vercel production domain for canonical links and sitemap generation. The Vercel project `xavier-portfolio` is connected to [xavierwijay/xavier-portfolio](https://github.com/xavierwijay/xavier-portfolio). Push changes to `main` for automatic production builds. After a successful deployment, check the live site linked above.
