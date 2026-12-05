# Alex Rivera — Portfolio Website
### Built with Next.js 14 · TypeScript · Tailwind CSS · Framer Motion

---

## 📁 Project File Structure

```
portfolio/
│
├── public/                          # Static assets
│   └── photo.jpg                    # ← Put your photo here
│
├── src/
│   ├── app/
│   │   ├── globals.css              # Global styles, Tailwind directives, fonts
│   │   ├── layout.tsx               # Root layout with <head> metadata
│   │   └── page.tsx                 # Main page — assembles all sections
│   │
│   ├── components/
│   │   ├── layout/
│   │   │   └── Navbar.tsx           # Fixed nav with scroll effect + mobile drawer
│   │   │
│   │   ├── ui/
│   │   │   └── FadeIn.tsx           # Reusable: FadeIn, SectionLabel, Badge, Pill
│   │   │
│   │   └── sections/
│   │       ├── Hero.tsx             # Hero: typewriter, particle bg, counter stats
│   │       ├── Marquee.tsx          # Scrolling tech stack belt
│   │       ├── About.tsx            # About: photo, bio, info pills
│   │       ├── Skills.tsx           # Skills: tabbed panels + animated bars
│   │       ├── Projects.tsx         # Projects: filterable grid with impact callouts
│   │       ├── Experience.tsx       # Experience timeline + Certs + Testimonials
│   │       ├── Blog.tsx             # Blog / Case studies grid
│   │       └── Contact.tsx          # Contact form + Footer
│   │
│   ├── data/
│   │   └── portfolio.ts             # ← ALL your content lives here (edit this!)
│   │
│   ├── types/
│   │   └── index.ts                 # TypeScript interfaces for all data
│   │
│   └── lib/
│       └── utils.ts                 # cn() utility for Tailwind class merging
│
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── postcss.config.js
├── next.config.js
└── README.md
```

---

## 🚀 Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Run development server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### 3. Build for production
```bash
npm run build
npm start
```

---

## ✏️ How to Personalise

### Replace placeholder content
All content is in **one file**: `src/data/portfolio.ts`

Edit:
- Your name, title, bio in the Hero and About sections
- Projects array with your real projects + GitHub/live links
- Experience timeline with your roles
- Certifications you've earned
- Testimonials from LinkedIn recommendations

### Add your photo
1. Save your photo as `public/photo.jpg`
2. In `src/components/sections/About.tsx`, find the comment:
   ```tsx
   {/* Replace this div with an <img> tag when you have your real photo */}
   ```
3. Replace the inner div with:
   ```tsx
   <img
     src="/photo.jpg"
     alt="Your Name"
     className="w-full h-full object-cover object-top"
   />
   ```

### Change your color accent
In `tailwind.config.ts`, update the `violet` color values to match your preference.

---

## 🌐 Deployment (Free)

### Vercel (Recommended — 1 click)
1. Push this repo to GitHub
2. Go to [vercel.com](https://vercel.com) → Import project
3. Vercel auto-detects Next.js — click Deploy
4. Add your custom domain for ~$12/year

### Netlify
```bash
npm run build
# Upload the .next folder or connect your GitHub repo
```

---

## 🛠 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Animations | Framer Motion |
| Intersection | react-intersection-observer |
| Fonts | Cabinet Grotesk + Satoshi (via Fontshare) + Fira Code |
| Deployment | Vercel (recommended) |
| Database | None needed ✓ |

---

## 📋 Sections Checklist

- [x] Hero — typewriter code, animated counters, floating chips
- [x] Marquee — scrolling tech stack belt
- [x] About — photo frame, bio, info pills, resume download
- [x] Skills — 3-tab panel with animated progress bars
- [x] Projects — filterable grid (All / Data / ML / Web) with impact callouts
- [x] Experience — vertical timeline with achievement bullets
- [x] Certifications — list with verified checkmarks
- [x] Testimonials — star-rated client quotes
- [x] Blog — case study / article cards (3 placeholder posts)
- [x] Contact — form with send state + 4 social channels
- [x] Footer — minimal with social links
