# Azim Rahman — Portfolio

React + Three.js portfolio for Azim Rahman (Unreal Engine artist & 3D visualizer).

**Look:** Rhye-inspired charcoal/cream creative studio  
**Motion:** Kineforge-style fullscreen panels, marquee, scroll reveals  
**Stack:** Vite · React (JavaScript) · React Compiler · React Router · Three.js

## Quick start

```bash
npm install
npm run dev
npm run dev -- --host   # to open in other devices of the same network
```

Open the URL Vite prints (usually `http://localhost:5173`).

```bash
npm run build    # production build → dist/
npm run preview  # preview the production build
npm run deploy   # build + publish dist/ to gh-pages branch
```

## Deploy to GitHub Pages

This repo is set up for [GitHub Pages](https://azimrahman18.github.io) via `gh-pages`:

```bash
npm run deploy
```

That runs `vite build` (and copies `index.html` → `404.html` for React Router), then pushes `dist/` to the `gh-pages` branch.

**One-time GitHub setting:** Repo → **Settings** → **Pages** → Source: **Deploy from a branch** → Branch: `gh-pages` / `/ (root)`.

Live URL: **https://azimrahman18.github.io**

## Project structure

```
src/
  components/     # layout, home, work, panorama, ui
  data/           # site content (edit here)
  hooks/          # useReveal, etc.
  pages/          # route pages
  styles/         # CSS variables + global styles
public/images/    # panoramas + project stills
```

## Content editing

| File | What it controls |
|------|------------------|
| `src/data/site.js` | Name, nav, craft panels, capabilities, stats |
| `src/data/panoramas.js` | 360° folders & image paths |
| `src/data/environments.js` | YouTube videos + stills |
| `src/data/models.js` | 3D cards, local `.glb` paths (`modelSrc`), wireframe / clay stills |
| `src/data/projects.js` | Featured / viz / design / work category cards |
| `src/data/about.js` | About bio, skills, timeline |

Images live in `public/images/panoramas/` and `public/images/projects/`.  
3D models (`.glb`) live in `public/models/` — see that folder’s README for export + config steps.

## React Compiler

Enabled in `vite.config.js` via `@rolldown/plugin-babel` + `reactCompilerPreset()` (required for Vite 8 + `@vitejs/plugin-react` v6). It auto-memoizes components — no manual `useMemo` / `useCallback` required for typical UI.

## Legacy site

The previous vanilla HTML/CSS/JS site is archived under `_legacy/` for reference.
