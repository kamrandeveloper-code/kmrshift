# KMR Shift image placement guide

All images below are already downloaded, optimized and placed in the site. To replace one later, keep the exact file name and dimensions, then rebuild. Use real photos, avoid watermarks, visible third-party logos, fake dashboards and graphic medical close-ups.

| Exact public path | Exact size | Used for | Replacement guidance |
|---|---:|---|---|
| `public/images/hero-software-team.webp` | 1600 x 1000 | Home hero, services hero, web/app conversion section, OG background | Real software team or developers at monitors, landscape, subject not too close to edges |
| `public/images/dental-reception.webp` | 1400 x 1000 | Home product card, products page, dental product hero, book demo | Bright dental reception with patient and staff, no visible clinic logo |
| `public/images/dental-clinic-team.webp` | 1400 x 1000 | Products hero and dental product practice section | Dental team collaborating, modern clinic, no treatment close-up |
| `public/images/pharmacy-counter.webp` | 1400 x 1000 | Home product card and pharmacy product hero | Pharmacist at counter/computer with medicine shelves, South Asian medical-store feel preferred |
| `public/images/pharmacy-shelves.webp` | 1400 x 1000 | Home trust section, products card, pharmacy practice section | Staff organising stocked medicine shelves, realistic pharmacy interior |
| `public/images/legacy-modernization.webp` | 1400 x 1000 | Home services visual, services card, legacy service hero | Vintage desktop/office scene that clearly signals old systems |
| `public/images/custom-software-dashboard.webp` | 1400 x 1000 | Home product/services visuals, custom software hero, data security hero | Person reviewing a laptop dashboard, charts readable but no fake client data |
| `public/images/about-workspace.webp` | 1400 x 1000 | Home process, about hero, blog hero, contact, web/app card | Team collaborating around laptops in a real workspace |
| `public/images/web-app-development.webp` | 1400 x 1000 | Web & App Development hero/card and home/services cards | Developer workstation, laptop and monitors with code, top-down or over-shoulder |
| `public/images/blog-dental-bookings.webp` | 1200 x 800 | Dental bookings article card and hero | Clean modern dental room, empty or reception-focused |
| `public/images/blog-new-clinic.webp` | 1200 x 800 | Ireland new clinic article card and hero | Bright new dental clinic interior |
| `public/images/blog-legacy-modernization.webp` | 1200 x 800 | Legacy modernization article card and hero | Old desktop computer, clean composition |
| `public/images/apis-integrations.webp` | 1400 x 1000 | Services APIs card, web applications visual, web/app APIs card | Engineer connecting systems/server cables, no visible logos |
| `public/images/automation-workflow.webp` | 1400 x 1000 | Automation page hero, Services Automation card and section, 404 | Team mapping workflow/process on a wall, bright and human |
| `public/images/database-migration.webp` | 1400 x 1000 | Services Database Migration card, privacy hero | Secure server room/data infrastructure, clean aisle |
| `public/images/og-kmrshift.jpg` | 1200 x 630 | Open Graph and Twitter sharing image | KMR Shift logo, short headline and software-team background; keep text inside safe margins |

## Favicon and app icons

Generated from the left KMR mark in `public/brand/kmrshift.webp`, placed on paper `#f4f4f5` with an orange base line. Do not distort the mark.

| Exact path | Exact size | Purpose |
|---|---:|---|
| `src/app/favicon.ico` | 16 x 16, 32 x 32, 48 x 48 | Browser favicon |
| `src/app/icon.png` | 512 x 512 | Next.js app icon |
| `src/app/apple-icon.png` | 180 x 180 | Apple touch icon |
| `public/favicon-32x32.png` | 32 x 32 | Browser icon |
| `public/favicon-16x16.png` | 16 x 16 | Browser icon |
| `public/icon-192.png` | 192 x 192 | Web manifest icon |
| `public/icon-512.png` | 512 x 512 | Web manifest icon |
| `public/site.webmanifest` | JSON | Installable web app metadata |

## Optimization target

- Hero WebP: under 350 KB.
- Other WebP images: under 250 KB each.
- Current placed image set is about 1.5 MB total before Next.js responsive image optimization.
