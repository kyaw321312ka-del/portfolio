# Portfolio starter

A Next.js App Router portfolio organized around reusable components, separate
content data, and dynamic project detail pages.

## Getting started

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## Project structure

- `src/app/` contains the routes and shared root layout.
- `src/components/` contains reusable layout, section, and UI components.
- `src/data/` contains project, skill, and experience content.
- `src/lib/` contains shared helpers.
- `public/` contains static assets such as images, icons, and a CV.

Project details use the dynamic route `src/app/projects/[slug]/page.tsx`; add
entries to `src/data/projects.ts` to create project pages.

## Personalize the starter

Replace any remaining sample contact address, experience, skills, and project
content with your own details. Add your profile and project images under
`public/images/`, and place a downloadable CV under `public/cv/`.
