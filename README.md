# Gowsikan Tamilselvan: Portfolio (Next.js)

Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · HeroUI · shadcn/ui-style components (Radix + CVA) · Material UI · Swiper · Chart.js · Framer Motion · next-themes

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Edit content
Everything (bio, stats, skills, experience, projects, links) is in `lib/data.ts`.
- Skill levels, the radar chart and the "Where my time goes" doughnut are self-rated placeholders. Adjust them in `lib/data.ts` and `components/skills.tsx`.
- Resume PDF is served from `public/Gowsikan_Tamilselvan_Resume.pdf`. Replace it when you update your resume.

## Deploy
Push to GitHub and import into Vercel (zero config). Then add the live URL to your resume next to GitHub.
