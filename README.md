# Vishwas B M · Portfolio

React + Vite, in two views that share the same content:

- **The 3D lab** (`src/lab/`): a dark robotics lab built with Three.js and
  React Three Fiber. A small robot drives along a planned path between five
  stations; each project is a sculpture made of particles. Text cards and
  panels are ordinary HTML on top of the canvas.
- **The page** (`src/App.jsx`): the full portfolio as one readable page.

Desktop visitors with a mouse start in the lab. Phones, touch screens,
reduced-motion users, browsers without WebGL 2, and links to a section
(such as `/#track-nes`) get the page. Either view links to the other, and
`?view=lab` or `?view=page` forces one. The lab's code is a separate chunk,
so the page never downloads three.js.

The page is a journal article: one reading column, notes in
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

In the lab, `src/lab/stops.js` lists the stations: their order, position,
the short text on each card, and which panel opens. The particle shapes are
generated in code in `src/lab/shapes.js` (no 3D model files).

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
  Root.jsx                   picks the lab or the page
  App.jsx                    page layout and sections
  lab/
    Lab.jsx                  boot screen, text cards, station rail, keys
    Scene.jsx                the 3D scene, camera and robot
    shapes.js                particle sculptures for each station
    stops.js                 stations and camera positions
    Panel.jsx                case-study and about panels
    lab.css                  lab styles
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
