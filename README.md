# CS Portfolio (React + Vite + Tailwind)

Bilingual (English / Khmer), dark and light theme, animated portfolio.

## Setup
```bash
npm install
cp .env.example .env     # add your Formspree form ID
npm run dev              # http://localhost:5173
```

## Customize
- All text, links, skills, projects and timeline: `src/data/data.js` (English and Khmer)
- Put your CV at `public/cv.pdf` and a social image at `public/og-image.png`
- Project screenshots: replace `src/assets/project.svg` or add an `img` field per project
- Contact form: create a free form at formspree.io and set `VITE_FORMSPREE_ID`

## Build
```bash
npm run build            # output in dist/
npm run preview
```

## Deploy
- **Vercel**: push to GitHub, import the repo at vercel.com. Framework "Vite" is detected automatically. Add `VITE_FORMSPREE_ID` under Environment Variables.
- **Netlify**: import the repo at netlify.com, build command `npm run build`, publish directory `dist`. Add `VITE_FORMSPREE_ID` under Site settings, Environment variables.
