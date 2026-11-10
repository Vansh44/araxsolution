# ARAX Solutions Trust — Website

Built with **Next.js 16** (App Router) + **TypeScript** + **Tailwind CSS**.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view locally.

## Deploy to Vercel

### Option 1 — Vercel CLI (fastest)

```bash
npm install -g vercel
vercel
```

Follow the prompts. Your site will be live in ~30 seconds.

### Option 2 — GitHub + Vercel Dashboard

1. Push this project to a GitHub repository:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/YOUR_USERNAME/arax-solutions.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → **Add New Project**
3. Import the GitHub repo
4. Vercel auto-detects Next.js — click **Deploy**

No environment variables required. Deploys out of the box.

## Project Structure

```
app/
├── layout.tsx            # Root layout, fonts, site-wide metadata
├── page.tsx              # Home page (assembles the sections below)
├── globals.css           # Design tokens + all public-site styles
├── sitemap.ts, robots.ts # SEO routes
├── pages/                # Inner pages (served at /who-we-are etc. via rewrites)
├── lib/
│   ├── site.ts           # Company details + navigation links
│   ├── services.ts       # Services and sectors content
│   └── blogData.ts       # Blog posts
└── components/
    ├── Nav.tsx, Footer.tsx, LayoutShell.tsx
    ├── Motion.tsx        # Scroll reveal + pauses off-screen animation
    ├── Hero.tsx          # Home hero (the only animated illustration)
    ├── PageIntro.tsx     # Short, content-first opening for inner pages
    ├── ServiceShowcase.tsx, SectorCards.tsx, FeatureGrid.tsx, PostCard.tsx
    └── art/InfraArt.tsx  # SVG line illustrations

public/images/
├── blog/                 # Blog post images
└── site/                 # Site photography (sources in CREDITS.md)
```

## Customisation

- **Colors**: Edit CSS variables in `app/globals.css` (`:root` block)
- **Content**: Shared content lives in `app/lib/`; section-specific copy sits at the top of each component
- **Fonts**: Change `@import` in `globals.css` and update `--font-display` / `--font-body` variables
