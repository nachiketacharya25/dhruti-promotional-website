# Dhruti — marketing site

TanStack Start + React 19 + Tailwind v4, originally scaffolded by Lovable
(project `14afbb40-df31-4d35-ac6e-b84a3f95603b`) and finished locally.

```bash
npm install
npm run dev        # http://localhost:5173
npm run typecheck
npm run build      # Cloudflare Worker output in .output/
```

Before going live:
- Set the real domain in `src/data/site.ts` (`SITE_URL`), `public/robots.txt` and `public/sitemap.xml`.
- Connect the contact form in `src/sections/FinalCta.tsx` to a real endpoint; it currently sends nothing.
