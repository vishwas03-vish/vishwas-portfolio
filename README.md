# Vishwas B M · Portfolio

React + Vite. The layout is a journal article: one reading column, notes in
the margin, wide figures, Spectral headings and Inter text on white, with one
ultramarine accent. Projects are told as short stories. It also has an
RViz-style robot you can drive (in the Robotics section) and an Ubuntu-style
terminal.

## Run it locally

```bash
npm install
npm run dev
```

Open the link Vite prints (usually http://localhost:5173).

## Edit your content

Everything you'll want to change is in **`src/data.js`**: case studies,
robotics, more projects, how I work, leadership, achievements, skills,
certificates, about, education and links.

- Anything set to `null` (or an empty list) is hidden, so you can leave a field
  empty until you have the real thing.
- Each case study has `problem`, `people`, `built`, `decisions`, `status` and
  `next`, plus `media` for screenshots and a video.
- Case-study media goes in `public/case-studies/<project>/`. Every image needs
  `alt` text; videos get a `poster` image and can take a `captions` file (.vtt).
- Certificates with `featured: true` are always shown; the rest sit behind
  "Show all".
- Replace `public/vishwas_resume.pdf` to update your resume (keep the name, or
  change `resume` in `data.js`).
- `public/og-image.png` is the 1200×630 social preview image.

Add a terminal command in `src/components/Terminal.jsx`, inside `run()`.

## Deploy on Vercel

1. Push this folder to a GitHub repo.
2. On vercel.com, choose **Add New → Project** and import the repo.
3. Vercel detects Vite automatically (build: `npm run build`, output: `dist`).
   Click **Deploy**.

Every push to `main` redeploys the site.

## Files

```
src/
  data.js                    your content
  App.jsx                    page layout and sections
  styles.css                 theme and layout
  components/
    RobotViewport.jsx        the drivable robot in the Robotics section
    Terminal.jsx             the terminal in About and contact
public/
  case-studies/              screenshots and videos for the case studies
  certificates/              certificate PDFs linked from data.js
  og-image.png               social preview image
  vishwas_resume.pdf
  favicon.svg
```
