# uzairsaleem.dev

My portfolio. Next.js 16, React 19, TypeScript and plain CSS, deployed on Vercel.

Live at [uzairsaleem.dev](https://uzairsaleem.dev).

## Run it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where things live

- `src/app/page.tsx`: the home page
- `src/components/site/sections.tsx`: its sections (title and photo, about, stack, experience, projects, contact)
- `src/components/site/site.css`: the home page's styles. The colours for dark and light mode are in `src/app/globals.css`
- `src/app/resume/resume-data.ts`: the résumé. The home page's experience, projects and stack, the `/resume` page, the PDF and the Word file all read from here
- `src/content/`: case-study and blog text, kept for later and not shown on the site
- `public/`: only files the site uses. A test fails if a file there is not referenced

## Résumé files

```bash
npm run resume        # rebuild the PDF from /resume
npm run resume:docx   # rebuild the Word file
```

## Tests

```bash
npm test
```
