# Portfolio Website

A modern, minimal single-page portfolio built with Vite + React.

## Run locally

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build for production

```bash
npm run build
```

Output goes to `dist/`. Preview it with `npm run preview`.

## Make it yours

All placeholder content lives in **`src/data.js`**:

- `profile` — name, role, bio paragraphs, stats, email, GitHub/LinkedIn/résumé links
- `projects` — the three projects (title, description, tags, image path, live link)
- `skillGroups` — the three skill columns
- `navItems` — section labels

The three project images are local SVGs in `public/projects/`. Replace them with your own
screenshots (any image format) and update the `image` paths in `src/data.js`.

Colors and spacing are defined at the top of **`src/styles.css`** in the `:root` block:

- `--ice` — ice white (main background, ~60%)
- `--teal` / `--teal-deep` — deep teal (hero, skills, footer, ~30%)
- `--peach` / `--peach-soft` — soft peach (accents, ~10%)

## What's included

- Responsive single-page layout: Home, About, Projects, Skills, Contact
- Sticky navigation with active-section highlighting and mobile menu
- Smooth scrolling, scroll progress bar, and scroll-triggered reveals
- Accessible markup, keyboard focus states, and reduced-motion support
