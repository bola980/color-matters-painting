# Color Matters Painting, Inc.: Mobile Demo

Production-grade, mobile-first website demo for **Color Matters Painting, Inc.** (Marlborough, MA — serving MetroWest & Greater Boston).

Built with Next.js 16 + Tailwind CSS 4 + Framer Motion. Static export (`output: "export"`).

## Highlights
- Refined New England craftsmanship aesthetic (Alabaster `#FAF9F6`, Navy `#14213D`, Terracotta `#D95D24`)
- Plus Jakarta Sans display + Inter body (self-hosted via `next/font/google`, zero external font requests)
- Interactive 3-step Free Estimate Wizard (project + scope → photos + timeline → contact + instant confirmation)
- All photography self-hosted in `public/images/` (verified New England home, interior, kitchen, and painter shots)
- Recreated Color Matters logo (rainbow-bristle paintbrush + wordmark) as a crisp inline SVG
- Sticky mobile header + sticky bottom Call/Text bar (smart-hides while the wizard is on screen)
- Real business data only: Est. 2006, 20 years, 3,000+ homeowners, BBB A+ (since 2016), 3-year warranty, 5.0 stars on Angi (152 reviews), 5.0 stars on Houzz (11 reviews), (508) 215-6701
- No street address shown (per brief); all links are tel:/sms: or in-page anchors — zero dead links

## Run
```bash
npm install
npm run build   # static export to out/
npm start       # serve out/ locally
```

## Deploy
Static export: deploy `out/` to any static host, or connect the repo to Vercel (auto-deploys on push). GitHub Pages variant: `GH_PAGES=1 npm run build` (basePath `/color-matters-painting`).

> Demo only: built for Color Matters Painting, Inc. as a B2B preview. Not affiliated with the business.
