# AniVest — Landing Page

A fast, responsive, dependency-free landing page for **AniVest**, built with
semantic HTML, modern CSS, and a small vanilla JavaScript file. The design uses a
light cream and sage palette. No build step. Deploy directly to Vercel.

AniVest helps state universities in Zamboanga City buy fresh produce in bulk from
accredited farmer cooperatives — with clear prices, official receipts, and
reliable delivery. The page is intentionally short: hero, problem, solution, how
it works, and a pilot/market snapshot.

## Project structure

```
landing-page/
├── .vscode/
│   ├── extensions.json      # Recommended extensions (Live Server, Prettier)
│   ├── launch.json          # Chrome debug config
│   └── settings.json        # Workspace formatting + Live Server port
├── assets/
│   ├── anivest-logo.png     # Circular AniVest brand logo
│   ├── favicon.png          # 64x64 browser icon
│   ├── favicon.svg          # Legacy icon (unused)
│   ├── hero-field.jpg       # Blurred hero background image
│   └── og-image.png         # 1200x630 social share image
├── css/
│   └── styles.css           # Design tokens, layout, and components
├── js/
│   └── main.js              # Mobile nav, sticky header, footer year
├── .editorconfig
├── .gitignore
├── index.html
├── package.json
├── README.md
├── robots.txt
└── vercel.json              # Clean URLs, security and cache headers
```

## Preview locally

### Option 1 — VS Code Live Server (recommended)

1. Open this folder in VS Code.
2. Install the recommended extensions when prompted.
3. Right-click `index.html` and choose **Open with Live Server** (or click **Go Live**).
4. Visit <http://127.0.0.1:5500>.

### Option 2 — npm

```bash
npm run dev
```

Then open <http://localhost:3000>.

On Windows PowerShell, if `npm` is blocked by the execution policy, use
`npm.cmd run dev` instead.

### Option 3 — Python

```bash
python -m http.server 3000
```

Then open <http://localhost:3000>.

## Deploy to Vercel

### Git (recommended)

1. Push this folder to a GitHub, GitLab, or Bitbucket repository.
2. Go to <https://vercel.com/new> and import the repository.
3. Framework preset: **Other**. Leave the build command and output directory empty.
4. Click **Deploy**.

Vercel serves the folder as a static site. `vercel.json` adds clean URLs,
security headers, and long-lived caching for assets.

### Vercel CLI

```bash
npm install -g vercel
vercel
vercel --prod
```

On Windows PowerShell, if scripts are blocked by the execution policy, use
`npm.cmd install -g vercel` and `npx.cmd vercel` instead.

No environment variables are required.

## Customize before launch

- **Contact and calls to action** — the buttons currently use
  `mailto:hello@anivest.ph`. **`hello@anivest.ph` is a placeholder**; replace it
  with your real signup, contact form, or Calendly link before going live.
- **Copy** — edit `index.html`. The page covers the problem, solution, how it
  works, and the pilot/market snapshot.
- **Colors and type** — edit the design tokens in `css/styles.css` under `:root`.
- **Social preview** — replace `assets/og-image.png` (keep it 1200×630). After
  deploy, update the relative `/assets/og-image.png` meta URLs in `index.html` to
  absolute URLs on your domain for the best social-platform support.
- **Logo and favicon** — the site uses `assets/anivest-logo.png` in the header
  and footer. Replace it and `assets/favicon.png` to update the brand mark.
- **Hero background** — replace `assets/hero-field.jpg`. The image is blurred and
  softened with a cream overlay in `css/styles.css`; adjust the blur and overlay
  opacity there.
- **Footer year** — updates automatically via `js/main.js`.

## Content sources

The page is based on the **AniVest Venture Viability Analysis** prepared for the
Wadhwani Foundation by WMSU students in Zamboanga City.

- Post-harvest loss (~42%) and wholesale price gap (~40% above farmgate):
  Fast Logistics, “Agro-logistics in the Philippines.”
- Market sizing: Ken Research and Mordor Intelligence (2026), using the deck's
  assumptions — Zamboanga City is about 0.9% of Philippine produce demand and
  Sagip Saka-eligible state universities are about 10% of that.
- Validation: five stakeholder interviews and prototype feedback from the deck.

Review and refresh these figures before using the page publicly. The market
numbers are estimates, and the page labels them as such.

## Quality notes

- Semantic landmarks, one `h1`, logical heading order, skip link.
- Keyboard-accessible navigation with visible focus states.
- Mobile-first layout; tested around 360, 390, 768, 1024, and 1440 px.
- Light-only cream and sage palette for a soft, consistent look.
- Reduced-motion preference respected.
- No external fonts, frameworks, or image requests — fast first paint.
- Simple centered layout with three compact content sections.

## License

MIT
