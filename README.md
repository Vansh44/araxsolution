# ARAX Solutions Trust — Website

Built with **Next.js 15** (App Router) + **TypeScript** + **Tailwind CSS**.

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
├── layout.tsx          # Root layout + metadata
├── page.tsx            # Home page (assembles all sections)
├── globals.css         # Design tokens + global styles
└── components/
    ├── Nav.tsx         # Fixed navigation bar
    ├── Hero.tsx        # Hero section with stats
    ├── Challenges.tsx  # Challenge → approach table
    ├── Model.tsx       # 3-pillar delivery model cards
    ├── Benefits.tsx    # 6 client benefit cards
    ├── Engage.tsx      # Engagement models + principle quote
    └── Footer.tsx      # Footer with links and ABN
```

## Customisation

- **Colors**: Edit CSS variables in `app/globals.css` (`:root` block)
- **Content**: Each section component holds its own data array at the top of the file — easy to update
- **Fonts**: Change `@import` in `globals.css` and update `--font-display` / `--font-body` variables
