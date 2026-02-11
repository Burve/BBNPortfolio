# Burve Labs — Link Hub

A single-page link hub for **Burve Broadcast Network** that routes visitors to articles, projects, fiction, and community. Neo-editorial design with serif typography, warm ivory tones, and muted gold accents. Built for free hosting on GitHub Pages.

## Quick Start

### Prerequisites

- [Bun](https://bun.sh/) (v1.0+)

### Install & Run

```bash
bun install
bun run dev
```

Open [http://localhost:4000/BBNPortfolio/](http://localhost:4000/BBNPortfolio/).

### Build for Production

```bash
bun run build
```

Output goes to `dist/`. Preview the production build:

```bash
bun run preview
```

## How to Edit Content

All links, titles, descriptions, and brand info live in one file:

```
src/data/content.ts
```

### Articles

Find the `articles` array. Each article has:

```typescript
{
  id: 1,
  title: 'Your Article Title',
  description: 'One or two sentence summary.',
  tags: ['Tag1', 'Tag2'],
  links: {
    substack: 'https://your-substack-url.com/...',
    devto: 'https://dev.to/...',
    medium: 'https://medium.com/...',
    hackernoon: 'https://hackernoon.com/...',
  },
}
```

Replace the `<SUBSTACK_URL_1>` style placeholders with your real URLs.

### Projects

The `projects` array has three entries:

1. **GitHub Template** (`type: 'github'`) — your template repo
2. **Royal Road** (`type: 'fiction'`) — fiction releases
3. **Skool Community** (`type: 'community'`) — your paid community CTA

### Brand Info

The `brand` object controls:
- `name` — main heading ("Burve Labs")
- `network` — subheading ("Burve Broadcast Network")
- `tagline` — short description line
- `avatarPlaceholder` — initials shown in avatar circle
- `avatarImage` (optional) — avatar image path or URL

For a local image on GitHub Pages:

1. Put your image in `public/` (example: `public/avatar.jpg`)
2. Set `avatarImage: 'avatar.jpg'` in `src/data/content.ts`
3. Keep `avatarPlaceholder` as fallback text if the image is missing/unavailable

### Social Links

The `social` object has `twitter`, `bluesky`, and `email` fields.

## GitHub Pages Deployment

### GitHub Actions (Recommended)

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

permissions:
  contents: read
  pages: write
  id-token: write

concurrency:
  group: pages
  cancel-in-progress: true

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest
    environment:
      name: github-pages
      url: ${{ steps.deployment.outputs.page_url }}
    steps:
      - uses: actions/checkout@v4
      - uses: oven-sh/setup-bun@v2
      - run: bun install
      - run: bun run build
      - uses: actions/configure-pages@v4
      - uses: actions/upload-pages-artifact@v3
        with:
          path: dist
      - id: deployment
        uses: actions/deploy-pages@v4
```

Then enable GitHub Pages in repo settings > Pages > Source: GitHub Actions.

### Manual Deploy

```bash
bun run build
npx gh-pages -d dist
```

### Custom Domain

If you add a custom domain, change the `base` in `vite.config.ts`:

```typescript
base: '/',  // was '/BBNPortfolio/'
```

## Tech Stack

- **Vite 7** — build tool
- **React 19** — UI library
- **TypeScript** — type safety
- **Tailwind CSS 4** — utility-first styling (CSS-first config via `@tailwindcss/vite`)
- **Bun** — package manager and runtime

## Project Structure

```
├── index.html                  # HTML entry point
├── vite.config.ts              # Build config (base path, port, plugins)
├── src/
│   ├── index.css               # Tailwind imports + global styles + keyframes
│   ├── data/
│   │   └── content.ts          # ALL content — edit this file
│   ├── entries/
│   │   └── main.tsx            # Mounts <LinkHub /> into #root
│   └── designs/
│       └── LinkHub.tsx         # Neo-Editorial link hub component
└── public/
    └── .nojekyll               # Prevents Jekyll processing on GitHub Pages
```
