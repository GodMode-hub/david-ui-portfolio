# David Odemilin — Frontend Engineering Portfolio

Personal portfolio and project hub for **David Odemilin** (`@GodMode-hub`), Frontend Software Engineer & UI/UX Designer based in Abuja, Nigeria.

**Live Site:** https://david-ui-portfolio.vercel.app/

## Featured Projects (All Live on Vercel)

| Project | Stack | Focus | Live Demo |
| :--- | :--- | :--- | :--- |
| **VELOURA** | Next.js 15 App Router, TypeScript, Tailwind CSS | Luxury fashion storefront with SSR/SSG product pages, JSON-LD SEO, Lookbook bundles, persistent cart | https://veloura-nextjs.vercel.app |
| **AURALIS** | Next.js 15 App Router, TypeScript, Tailwind CSS | Minimalist hardware eCommerce with side-by-side spec comparator, workstation bundles, and SEO | https://auralis-store-psi.vercel.app |
| **KINETIX** | HTML5, Tailwind CSS, Vanilla ES6+ | Enterprise logistics command center with 16 shipments, telemetry inspector, checkpoint progression, CSV export | https://kinetix-ops.vercel.app |
| **NOMADIC** | HTML5, Tailwind CSS, Vanilla ES6+ | Architectural stays booking platform with multi-night price calculator, live host chat, and trips drawer | https://nomadic-stays.vercel.app |
| **PULSE BEAT** | Web Audio API, HTML5 Canvas, Tailwind CSS | Multi-page audio studio (Discover, Library, Playlists, Podcasts) with live synth playback & FFT visualizer | https://pulsebeat-studio.vercel.app |
| **VERVE** | HTML5, Tailwind CSS, Accessible UI | Telehealth portal with 12 specialists, biometric vitals logging, video visit booking, and pharmacy refills | https://verve-health.vercel.app |
| **VINCE TRADE** | Multi-page HTML/CSS/JS | 3-pane multi-asset execution terminal with Area/Candlestick charts and clickable order book depth | https://vince-trade-terminal.vercel.app |
| **SOLACE** | Multi-page HTML/CSS/JS | Mindful daily journal with ambient cover switcher, mood analytics, and Markdown export | https://solace-journal-sigma.vercel.app |

## Engineering Notes & Trade-offs

- **Zero-framework core portfolio:** The main portfolio intentionally runs on semantic HTML5, custom CSS variables, and vanilla JavaScript (`app.js`) so initial paint stays instant without a bundler overhead.
- **Context-aware project launches:** Projects launched from the portfolio append `?from=portfolio` and persist the flag in `sessionStorage`, showing a `← Portfolio` return control and wiring a `popstate` sentinel so Back/Escape closes the tab cleanly. When opened directly via their standalone Vercel URLs, they behave as completely independent web apps.
- **Performance:** Scroll-spy highlighting is throttled via `requestAnimationFrame` with passive listeners, and section reveal animations use `IntersectionObserver` so they unobserve after first paint.
- **ATS-Friendly Resume:** Includes both an interactive HTML resume view (`resume.html`) and pre-generated 1-page PDF/DOCX downloads for recruiter compatibility.

## Running Locally

No build step is required for the static portfolio:

```bash
# Serve locally with any static server (e.g., VS Code Live Server or npx serve)
npx serve .
```

## Contact

- **Email:** davidodemilin96@gmail.com
- **GitHub:** https://github.com/GodMode-hub
- **Location:** Abuja, Nigeria (Open to Remote & Relocation)
