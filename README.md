# Portfolio Website

A modern, minimal multi-page portfolio built with Vite + React and React Router.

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

- `profile` — name, role, headline, intro, stats, email, GitHub/LinkedIn/résumé links
- `heroTags` — the tag chips shown under the hero role
- `projects` — the five projects (title, description, tags, image path, live link)
- `skillGroups` — the three skill columns
- `navItems` — route labels and paths
- `contactFormAccessKey` — the Web3Forms access key used by the home contact form

### Pages and routing

- `/` — Home: hero, stats band, and contact card
- `/projects` — Projects page
- `/skills` — Skills page

The site uses `BrowserRouter`, so your host must serve `index.html` for unknown paths
(SPA fallback). Netlify/Cloudflare Pages can use `/* /index.html 200`; Vercel needs a rewrite;
GitHub Pages needs a `404.html` redirect fallback.

### Enable the contact form

The form submits directly to [Web3Forms](https://web3forms.com). Create a free access key there,
then replace the placeholder in `src/data.js`:

```js
export const contactFormAccessKey = 'your-web3forms-access-key'
```

Until this is set, the form will show an error on submit. The visitor's email is used as the
reply-to address, so you can reply directly from your inbox. The access key is public by design;
it only allows submissions to your inbox.

The five project images are local SVGs in `public/projects/`. Replace them with your own
screenshots (any image format) and update the `image` paths in `src/data.js`.

Colors and spacing are defined at the top of **`src/styles.css`** in the `:root` block:

- `--ice` — ice white (main background, ~60%)
- `--teal` / `--teal-deep` — deep teal (hero, skills, stats bar, ~30%)
- `--peach` / `--peach-soft` — soft peach (accents, ~10%)

## What's included

- Responsive multi-page layout: Home (hero, stats band, overlay contact card), Projects, Skills
- Contact card with required name/email/message fields, inline validation, and send status
- Sticky navigation with active-route highlighting and mobile menu
- Scroll progress bar, scroll-to-top on navigation, and scroll-triggered reveals
- Accessible markup, keyboard focus states, and reduced-motion support
