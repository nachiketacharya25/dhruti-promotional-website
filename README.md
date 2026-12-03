# Dhruti: promotional website for an algorithmic trading platform

These are design iterations of a marketing website for **Dhruti's** algorithmic trading software and engineering service. The site explains the offering, shows technical capability at a high level and collects client enquiries. It is not the trading application itself, and it deliberately reveals no proprietary strategy logic.

The repo has four versions built from the same brief ([algorithmic_trading_promotional_website_prompt.md](Dhruti%20Promotional%20Website%204/algorithmic_trading_promotional_website_prompt.md)), with different approaches to structure and interaction.

| Version | Stack | Notes |
|---|---|---|
| [1](Dhruti%20Promotional%20Website%201/) | Next.js, React Three Fiber, GSAP, Lenis | A generated design-token palette, a WCAG contrast-check script, 3D hero scenes, interactive diagrams and graphs |
| [2](Dhruti%20Promotional%20Website%202/) | TanStack Start, React 19, Tailwind v4, Framer Motion | Scaffolded in Lovable and finished by hand. It builds to a Cloudflare Worker. |
| [3](Dhruti%20Promotional%20Website%203/) | Next.js, React Three Fiber, GSAP, Lenis | A leaner rewrite around a single scroll-driven 3D "stage" |
| [4](Dhruti%20Promotional%20Website%204/) | Next.js, React Three Fiber, GSAP, Lenis | The latest refinement of version 3 |

[Final Logo](Final%20Logo/) holds the brand logo in SVG, PNG, JPG and PDF, plus a mockup.

## Run a version

```bash
cd "Dhruti Promotional Website 4"
npm install
npm run dev          # http://localhost:3000
npm run typecheck
npm run build        # static export to out/
```

Versions 1, 3 and 4 are static exports that nginx can serve with no Node process. `DEPLOY.md` in each folder covers the deploy steps and the contact details to fill in before launch.

## Highlights

- 3D scenes in React Three Fiber, with scroll choreography in GSAP and Lenis
- Automated colour-contrast checks (`npm run check:contrast`)
- Static export, so it's fast and cheap to host
- A confidentiality rule from the brief: the example strategy (a NIFTY weekly iron fly) appears only at a high level, with no strikes, entry or exit rules
