# Fieldnotes — Blog App (Next.js)

A full-fledged blog application built with Next.js, showcasing server-side
rendering, dynamic routing, and modern data fetching. Built for the μLearn
task **"Blog Application with Next.js — 800 Karma points"**.

## Features

- **Server-Side Rendering** — the homepage and each post page fetch data with
  `getServerSideProps`, so content is rendered on the server for every request
- **React Query** for client-side fetching/caching, hydrated from the SSR data
  via `@tanstack/react-query`'s dehydrate/hydrate pattern (no duplicate fetch
  on first load)
- **Dynamic routing** — `pages/posts/[id].js` renders any post by ID
- **Search** — client-side, live-filters the post list by title/content
- **Tailwind CSS** — responsive, accessible, custom design system (no default
  Tailwind look)
- **SEO** — per-page `<title>`, meta description, and Open Graph tags via
  `next/head`; `robots.txt` included
- **Accessibility** — semantic HTML, skip-to-content link, labeled search
  input with a live result count, visible focus states, `aria-live` regions
  for loading/empty states

## Tech stack

- Next.js 14 (Pages Router)
- React 18
- @tanstack/react-query 5
- Tailwind CSS 3

## Data source

By default the app fetches from [JSONPlaceholder](https://jsonplaceholder.typicode.com/posts),
a stable public mock API, so it works with zero configuration.

To use your own **mockapi.io** endpoint instead (as suggested in the task):

1. Create a free project at [mockapi.io](https://mockapi.io) with a resource
   containing `title`, `body` (or `content`), and `author` fields.
2. Copy `.env.example` to `.env.local` and set:
   ```
   NEXT_PUBLIC_API_URL=https://<your-project-id>.mockapi.io/api/v1/posts
   ```
3. Restart the dev server.

`lib/api.js` normalizes both shapes automatically.

## Project structure

```
next-blog-app/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   ├── Layout.jsx
│   ├── SearchBar.jsx
│   ├── PostCard.jsx
│   └── PostList.jsx
├── lib/
│   ├── api.js
│   └── queries.js
├── pages/
│   ├── posts/
│   │   └── [id].js
│   ├── _app.js
│   ├── _document.js
│   ├── 404.js
│   └── index.js
├── public/
│   ├── favicon.svg
│   └── robots.txt
├── styles/
│   └── globals.css
├── .env.example
├── next.config.js
├── tailwind.config.js
├── postcss.config.js
├── package.json
└── README.md
```

## Run locally

Requires Node.js 18.17+.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

Build for production:

```bash
npm run build
npm run start
```

## Deploy

### Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Next.js blog app"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

### Deploy to Vercel

Next.js is Vercel's native framework — no config file needed.

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repo.
2. Vercel auto-detects Next.js and sets the build command/output automatically.
3. If you're using your own mockapi.io endpoint, add `NEXT_PUBLIC_API_URL` under
   **Project Settings → Environment Variables** before deploying.
4. Click **Deploy**.

## μLearn task submission

Per the task's submission guidelines, post in `#web-development` with:
- The deployed blog app link
- Key screenshots
- The GitHub repo link (with this README)
- Hashtag `#cl-web-projectblog`
