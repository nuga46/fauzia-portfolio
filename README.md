# Fauzia Tuzzahra – Portfolio

Personal portfolio website built with React + Vite, deployed to GitHub Pages by GitHub Actions.

## Run locally

```bash
npm install
npm run dev      # development server at http://localhost:5173
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Where things are

- `src/data.js` – **all text content** (profile, experience, projects, skills, certificates, WhatsApp number). Edit here.
- `src/components/` – one component per section
- `src/styles.css` – theme and layout
- `public/images/` – photos and design images
- `.github/workflows/deploy.yml` – builds and deploys on every push to `main`

## Images

Put images in `public/images/` using exactly these names (`.jpg`, lowercase). Missing images are hidden
automatically (design works show a placeholder), so you can add them gradually.

Galleries arrange photos by their real size, so any orientation works and nothing gets cropped.
`npm run dev` and `npm run build` refresh `src/image-sizes.json` automatically. After adding images
without running either, run `npm run image-sizes` and commit the updated file.

| File | Where it appears |
|---|---|
| `photo.jpg` | Profile photo (hero). Portrait 4:5 works best. |
| `kemnaker-1.jpg` … `kemnaker-3.jpg` | Kemnaker: internship kick off, Kemnaker RI building, with fellow interns |
| `satucerita-1.jpg` … `satucerita-3.jpg` | Satu Cerita WO: Reels grid, Instagram Story concepts, content pillar & calendar (teammate names masked) |
| `len-1.jpg`, `len-2.jpg` | PT Len Industri certificate and assessment sheet |
| `len-3.jpg` … `len-6.jpg` | PT Len photos: with the Sprint bike, MOLINAS team, MOLINAS venue, TNI visit at C4ISR |
| `gopay-1.jpg` | GoPay letter of recommendation |
| `lica-1.jpg` … `lica-3.jpg` | Lica Social Club: yoga, Pinklates photobooth, documenting the event |
| `logo-bangkit.png` | Kampus Merdeka / Bangkit logo (Education) |
| `ergo-1.jpg` … `ergo-6.jpg` | WFH Ergonomic Analysis app screenshots |
| `knk-1.jpg` … `knk-5.jpg` | KNK & PJKNK service app screenshots |
| `thesis-1.jpg` … `thesis-3.jpg` | Thesis: sentiment prediction page, training & evaluation page, confusion matrix (scenario 1) |
| `jktgo-1.jpg` | JKT GO! app screens |
| `webinar-1.jpg`, `webinar-2.jpg` | Webinar Design HMIF 2024 |
| `iffest-1.jpg`, `iffest-2.jpg` | IF Fest 2024 |
| `euphoria-1.jpg`, `euphoria-2.jpg` | Technology Euphoria 2022 |
| `fasilkom-1.jpg`, `fasilkom-2.jpg` | Fasilkom Games 2022 |
| `web-getsayur.jpg`, `web-fleurs.jpg`, `web-sita.jpg`, `web-hotel.jpg` | Creative Works – Web |
| `design-fleurs.jpg`, `design-getsayur.jpg`, `design-artcraft.jpg`, `design-mentalhealth.jpg`, `design-salon.jpg`, `design-fleksibel.jpg`, `design-jktgo.jpg`, `design-lifeatbangkit.jpg` | Creative Works – Graphic |

Keep each image under about 500 KB (around 1600 px wide) so the site loads quickly.

## Deploy

1. Push this repo to GitHub.
2. In the repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. Every push to `main` rebuilds and publishes the site.
