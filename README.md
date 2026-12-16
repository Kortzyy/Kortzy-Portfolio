# Kurt Russel B. Zarate · Portfolio

Personal portfolio of **Kurt Russel B. Zarate**, a 4th-year BSIT student at The National Teachers College,
focused on data analysis, quality assurance, and junior development. Open to OJT and internship.

Built with **Next.js 14 (App Router)**, **TypeScript**, and **Tailwind CSS**. It is a single static page with
no animation libraries; the only runtime dependencies are Next.js, React, `clsx`, and `tailwind-merge`.

---

## Run it locally

You need Node.js 18.17 or newer; Node 24 is recommended. `package.json` asks Vercel for Node 24
(`"engines": { "node": "24.x" }`), so on Node 20 or 22 npm prints an `EBADENGINE` warning that you can ignore.

```bash
npm install        # install dependencies
npm run dev        # start the dev server at http://localhost:3000
npm run build      # production build
npm start          # serve the production build
npm run lint       # ESLint (next/core-web-vitals)
npm run type-check # TypeScript, no output files
```

---

## Deploy on Vercel

You don't need to run anything locally: Vercel installs the dependencies and builds the site on its servers.

1. Push the code to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), choose **Import** next to `Kortzy-Portfolio`, and select **Deploy**.
   Vercel detects Next.js and uses Node 24 from `package.json`. No settings or environment variables are needed.
3. Every push to `main` deploys again. Pull requests get their own preview link.

To deploy without GitHub, drag the project folder (or a `.zip` of it, without `node_modules` and `.next`)
onto [vercel.com/drop](https://vercel.com/drop) while signed in. That project isn't connected to Git,
so each update needs a new drop.

---

## Where things live

```
public/
├── Kurt-Russel-Zarate-CV.pdf     # the file behind every "Download CV" button
├── images/kurt-zarate.webp       # portrait in the hero
├── images/projects/              # project pictures (RepLiT, COVID-19 case study, corn dashboard, DrawAir, calculator, RENEBOT)
├── images/skills/logos.svg       # technology logos shown in Skills (one <symbol> per logo)
└── certificates/                 # <name>.webp (full size) + <name>-thumb.webp (card)

src/
├── data/portfolio.ts             # ALL text content: profile, about, experience,
│                                 # projects, skills, certificates. Edit this file.
├── types/index.ts                # TypeScript types for the data
├── app/
│   ├── layout.tsx                # font, page title, description, social preview tags,
│   │                             # and the tiny script that applies the saved theme
│   ├── fonts/                    # IBM Plex Sans (woff2) and its license
│   ├── page.tsx                  # puts the sections in order
│   ├── globals.css               # light and dark color values, buttons, focus ring, reveal animation
│   ├── icon.svg                  # browser tab icon (KZ monogram)
│   └── opengraph-image.tsx       # link-preview image, generated at build time
└── components/
    ├── layout/Navbar.tsx         # sticky header, scroll spy, mobile menu
    ├── sections/                 # Hero, About, Experience, Projects, ProjectCover,
    │                             # ProjectDetailsButton (opens a project's write-up),
    │                             # Skills, Certificates, Contact (+ Footer)
    └── ui/                       # Icon set, SkillIcon + BrandLogo (icons and logos in Skills),
                                  # Section wrapper and tags, RevealObserver,
                                  # ThemeToggle (the sun/moon switch in the header)
```

---

## Common updates

### Replace a placeholder project cover with a real screenshot

Projects without an `image` show a neutral placeholder (grid and icon). To use a screenshot:

1. Save it as WebP in `public/images/projects/`, about **1600 × 1000** (16:10), under ~150 KB.
   Remove any private data first (customer names, phone numbers, keys).
2. In `src/data/portfolio.ts`, add an `image` to that project:

```ts
image: {
  src: "/images/projects/nj-water-pos.webp",
  alt: "Short description of what the screenshot shows",
  width: 1600,
  height: 1000,
},
```

The cover switches automatically. Keep the `alt` text short and specific, for example
"NJ Water point-of-sale screen on the counter PC". To swap an existing picture, replace the file and update its `alt`.

### How the Projects section is laid out

- Every project gets the same card, in the order of `projects`: three per row on computers, two on tablets,
  one on phones. There are no wide cards; with eight projects the last row on computers has two cards.
- A card shows the picture, type, title, the first three lines of the summary, date, role, the first five
  technologies, and up to two links: the site and the first repository.
- **View details**, or a click anywhere else on the card, opens the full write-up in a dialog: the whole summary,
  "My contribution", the problem, the features, every technology and every link.
- A project without links shows "No public links" on its card. Its `linkNote`, if it has one, is in the write-up.

### Add your LinkedIn

In `profile` (top of `src/data/portfolio.ts`), uncomment the `linkedin` line and paste your URL.
The Contact section and the footer show the LinkedIn button only when this is set.

### Update the CV

Replace `public/Kurt-Russel-Zarate-CV.pdf` with the new PDF, keeping the same file name.
If you rename it, update `cvPath` and `cvFileName` in `profile`.
Note: the CV PDF itself contains your phone number. The website shows only your email.

### Add a certificate

1. Export the certificate image (PNG/JPG) and save two WebP files in `public/certificates/`:
   `my-cert.webp` (max 1600 px on the long side) and `my-cert-thumb.webp` (max 640 px).
2. Add an entry to `certificates` in `src/data/portfolio.ts`:

```ts
{
  id: "my-cert",
  title: "Exact title from the certificate",
  issuer: "Issuing organization",
  platform: "Coursera",            // optional
  date: "Jan 15, 2027",            // shown on the card
  sortDate: "2027-01-15",          // used for newest-first sorting
  category: "course",              // "course" | "training" | "award"
  topics: ["Topic one", "Topic two"],
  verifyUrl: "https://coursera.org/verify/XXXXXXXX", // only if it has one
  image: "my-cert",                 // file name without .webp; leave out for text-only
  imageSize: { width: 1600, height: 1236 },
},
```

### Add or change a skill

Skills live in `skillGroups` in `src/data/portfolio.ts`. Each skill shows either the tool's logo or a line icon:

```ts
{ name: "Python", logo: "python" },        // a logo from public/images/skills/logos.svg
{ name: "Data cleaning", icon: "filter" },  // a line icon from src/components/ui/SkillIcon.tsx
```

Each group is one card, three per row on computers (two on tablets, one on phones), so six groups fill two
rows. The names you can use are listed in `BrandLogoName` and `SkillIconName` in `src/types/index.ts`. For a tool
that has no logo there yet, use an `icon` (for example `"code"` or `"database"`).
The logos come from [Simple Icons](https://simpleicons.org); each one is a trademark of its owner, shown
only to name the tool.
To add a logo, copy the `path` from the tool's SVG on simpleicons.org into a new
`<symbol id="name" viewBox="0 0 24 24">` in `public/images/skills/logos.svg`, and add the same name to
`BrandLogoName`.

### Set the live site URL (for link previews)

On Vercel, link previews (Messenger, LinkedIn, etc.) use the production URL automatically.
If you host the site somewhere else, set the environment variable `NEXT_PUBLIC_SITE_URL` to its address
(for example `https://your-domain.com`). Locally, `next build` prints a `metadataBase` warning; it is harmless.

---

## Design notes

- **Style:** plain and editorial: one typeface (IBM Plex Sans), gray text for dates and labels, one blue
  accent (`#1D4ED8` in light, `#60A5FA` in dark) kept for links, buttons, and the focus ring, thin rules, and
  4–6 px corners. Cards in a grid are all the same size.
- **Light and dark themes:** the site follows the visitor's device setting. The sun/moon switch in the header
  overrides it, and the choice is remembered in that browser. Each color is defined twice in
  `src/app/globals.css` (`:root` for light, `.dark` for dark) and given its Tailwind name in
  `tailwind.config.ts`, so components use names like `bg-paper` or `text-ink` that switch automatically.
  To change a color, edit both values in `globals.css`. The Contact band and footer stay dark in both themes.
- **Accessibility:** skip link, visible focus ring, keyboard-friendly mobile menu and certificate viewer,
  44 px touch targets, text contrast at WCAG AA or better in both themes, and reduced-motion support.
  Content is readable even with JavaScript turned off.
- **Performance:** the font ships with the site in `src/app/fonts` (loaded with `next/font/local`), so a
  build never has to download them from Google; images are pre-compressed WebP.
- **Honest content:** only information from the CV, the project repositories, and their documentation.
  Team projects say they are team projects and list Kurt's own part. Links appear only where a public
  repository or live site exists.

---

## Security note

This project uses **Next.js 14.2.35**, the last release of the 14.x line. Newer security fixes ship only for
Next.js 15.5 and later (`npm audit` lists them). The site has no server actions, API routes, or rewrites, and
`next.config.js` turns off the image optimizer (`images.unoptimized: true`), which closes the `/_next/image`
endpoint that the most severe advisories target. Upgrading to a supported Next.js version is still recommended
as a separate step.
