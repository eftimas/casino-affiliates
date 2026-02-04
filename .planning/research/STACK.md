# Technology Stack: Casino Affiliate Static Site

**Domain:** Static content site with affiliate link distribution, JSON-driven content
**Researched:** 2026-02-03
**Confidence:** HIGH (verified with official documentation and 2025 ecosystem data)

## Recommended Stack

### Core Framework

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Astro | 5.17+ | Static site generator with component framework | Most performant for content-heavy static sites targeting GitHub Pages. Islands architecture ships zero JavaScript by default. Fastest build times for JSON-driven content. Built-in Collections API for managing casino/bonus data. Integrates seamlessly with Tailwind and modern tools. |
| Node.js | 22.x LTS | Runtime environment for build toolchain | Active LTS support through April 2027. Stable, widely-used, paired with npm 10. Required for all npm-based static generators. |
| npm | 10.x | JavaScript package manager | Bundled with Node.js 22. Standard for dependency management in static site projects. |

### Styling & UI

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| Tailwind CSS | 4.1+ | Utility-first CSS framework | Generates only used CSS (~10KB max for typical site). Zero JavaScript overhead. Excellent for rapid responsive design. Paired seamlessly with Astro via @tailwindcss/vite plugin. Built-in dark mode support (important for 18+ disclaimer sections). P3 color support for modern browsers. |
| Astro Integrations | Latest | Official Astro plugins | Use @astrojs/tailwind integration (official support). Eliminates configuration complexity. |

### Image Processing

| Technology | Version | Purpose | When to Use |
|------------|---------|---------|-------------|
| Sharp | 0.34+ | High-performance image optimization | Required for Astro static site builds (faster than Squoosh default). Optimizes casino bonus screenshots and logo assets. Converts to WebP/AVIF automatically (25-35% size savings). Reduces file sizes 40-70% on average. Install as explicit dependency. |
| @unpic/astro | Latest | Universal image component library | Optional: Use if needing multi-source image optimization. Works well with casino affiliate screenshots from partner sites. |

### Content Management & Data

| Technology | Version | Purpose | When to Use |
|------------|---------|---------|-------------|
| JSON files | - | Content data format | Store casino list, bonus details, affiliate URLs in `/src/content/` as JSON files. Use Astro Collections API with Zod schemas for type safety. Simple format for solo operator to update via text editor. |
| Markdown (optional) | - | Blog/review content | If adding affiliate reviews or blog posts alongside JSON data. Astro supports mixed content types in Collections. |
| Astro Content Collections API | Built-in | Type-safe content querying | Define Zod schemas for casino bonus data structure. Prevents runtime errors from malformed JSON. Enables static page generation from `/src/content/casinos/*.json` files. |

### SEO & Meta Tags

| Technology | Version | Purpose | When to Use |
|------------|---------|---------|-------------|
| Astro SEO Integration | Built-in | Meta tag management | Use Astro's native Seo() component or astro-seo package. Generate Open Graph tags for social sharing (og:title, og:description, og:image, og:url). Recommended image: 1200x630px. Critical for affiliate click tracking (social sharing = traffic). |
| schema-dts or json-ld | Latest | Structured data markup | Manually inject JSON-LD schema.org markup for casino/review content. Improves AI search visibility and CTR (20-30% improvement documented). Use Casino, LocalBusiness, or Review schema types. |
| sitemap.xml generator | Built-in | Search engine indexing | Astro generates automatically. Include all casino pages + blog pages. |

### Performance & Monitoring

| Technology | Version | Purpose | When to Use |
|------------|---------|---------|-------------|
| Lighthouse CLI | Latest | Performance auditing | Run during build process with npm scripts. Audit static HTML before deployment. Target: Lighthouse 90+ scores (critical for affiliate trust). Check PageSpeed Insights for real-world CrUX data. |
| Google PageSpeed Insights | Free | Real-world performance data | Manual review after deployments. Tests both lab metrics and real-world user experience (28-day Chrome UX Report). |

### Deployment & CI/CD

| Technology | Version | Purpose | Why Recommended |
|------------|---------|---------|-----------------|
| GitHub Pages | - | Static hosting | Free tier sufficient for affiliate site. No backend required. HTTPS included. Domain support (if custom domain needed). |
| GitHub Actions | Built-in | Automated deployment | Use peaceiris/actions-gh-pages or Astro's native GitHub Action. Workflow triggers on git push. Automatically builds and deploys to `gh-pages` branch. Zero configuration after initial setup. |
| git | Latest | Version control | Deploy from repository. Allow solo operator to update content via git commits (JSON files + markdown). Track all changes. |

### Development Tools

| Tool | Purpose | Configuration Tips |
|------|---------|---------------------|
| VS Code | Recommended editor | Install "Astro" extension for syntax highlighting, intellisense for .astro files. Tailwind CSS IntelliSense extension for utility autocomplete. |
| pnpm or npm | Dependency management | Use npm 10.x (standard, no lock file complexity needed). Alternative: pnpm for faster installs (newer choice, 2025+), but npm is battle-tested. |
| TypeScript | Optional but recommended | Astro supports TypeScript natively. Use for Collections schemas (Zod) to catch content errors at build time. No runtime overhead for static site. |
| ESLint + Prettier | Code quality | Optional: Use @astrojs/check for Astro-specific linting. Prettier for consistent formatting of .astro templates. |

## Installation

```bash
# Create Astro project (includes Tailwind by default in newer templates)
npm create astro@latest -- --template minimal

# Or add to existing project
npm install astro

# Core dependencies
npm install astro @astrojs/tailwind tailwindcss

# Image optimization for static builds
npm install sharp

# SEO and structured data (optional but recommended)
npm install astro-seo

# Type safety for Collections
npm install zod

# Dev dependencies
npm install -D @astrojs/check typescript

# Lighthouse testing (optional, for quality gates)
npm install -D @next/bundle-analyzer lighthouse

# Optional: Better package manager (npm 10 is default)
# npm install -g pnpm@latest
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative | Why Not Primary |
|-------------|-------------|-------------------------|-----------------|
| Astro 5.17+ | Next.js 15 (static export) | If planning hybrid static + dynamic pages later; large React ecosystem preferred | Ships ~87KB JavaScript on blank page vs Astro's 0KB. Overkill for content-first affiliate site. Slower builds (22.90s vs Astro's 3-4s for 100 pages). Better for SPA/e-commerce hybrids. |
| Astro 5.17+ | Eleventy v3.1.2 | If extreme simplicity + zero-config preferred; team fluent in Liquid/Nunjucks templating | Excellent build speed (4,000 Markdown files in 1.93s) but requires manual Tailwind setup. Less opinionated structure = more decisions. Better for blogs, worse for component-based design. No Collections API (more manual work for JSON data). |
| Astro 5.17+ | Hugo 0.155+ | If site exceeds 10,000+ pages; Go backend already in stack; maximum build speed critical | Lightning-fast for massive content sites. Requires learning Go/Hugo templating. No modern JS framework integration. Better for news sites/documentation hubs. Overkill for <500 page affiliate site. |
| Astro 5.17+ | Jekyll 4.3 | If using GitHub Pages free Jekyll builds; team already Ruby-proficient | Native GitHub Pages support requires Ruby. Slower builds. Outdated plugin ecosystem. No component-based architecture. Good for personal blogs, weak for modern sites. |
| Tailwind 4.1+ | Bootstrap 5 | If team needs pre-built components; rapid prototyping with minimal customization | Larger CSS bundle (~50KB vs Tailwind 10KB). More opinionated component set. Heavier final payload. Better for admin dashboards, worse for marketing sites. Tailwind suits affiliate marketing sites better. |
| Tailwind 4.1+ | custom CSS | If design is extremely minimal or unique | No utility framework overhead. Requires more hand-written CSS. Slower development. No design system consistency across casino pages. Not recommended for small team. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| Server-side rendering (SSR) on Node backend | Defeats GitHub Pages constraints. Requires backend server. Adds complexity and cost (defeats free tier advantage). Won't deploy to GitHub Pages. | Full static generation (Astro with SSG). If affiliate tracking needed, use third-party services like LeadDyno, Everflow with UTM parameters. |
| Gatsby 5+ | Requires GraphQL, slower build times (29.05s for 4,000 pages), larger bundle. Overkill for JSON-based content. | Astro (faster, simpler, same GraphQL-like Collections API). |
| Outdated jQuery plugins for interactivity | Added JavaScript bloat. Poor modern browser support. Accessibility issues. | Islands architecture (Astro with minimal React/Vue components where needed). Zero JS by default aligns with performance goals. |
| Drupal, WordPress, or heavy CMS | Too much complexity for static site. Requires hosting. Vulnerabilities. Defeats GitHub Pages free tier. | JSON files + git workflow. Solo operator can edit files directly. Simple, auditable, secure. |
| Shadow DOM web components for styling | Breaks Tailwind scoping. Adds JavaScript. Overengineering for content site. | Astro scoped CSS + Tailwind utilities. Native CSS cascade works as intended. |
| Nested component hell (100+ props drilling) | Static site doesn't need stateful component trees. Hard to maintain. | Keep Astro components minimal. Use slots and composition. JSON data drives most content, not props. |
| Continuous Deployment without build checks | Risk pushing broken builds or content errors to live site. | GitHub Actions with Lighthouse + build validation. Run tests/audits before publishing. |

## Stack Patterns by Variant

**If content structure is JSON-heavy (casino data, bonuses, affiliate rates):**
- Use Astro Collections API with Zod schemas
- Store data in `/src/content/casinos/*.json`
- Generate pages via `getStaticPaths()` with casino ID
- Because: Type safety, easy to validate casino data before build

**If design requires heavy interactivity (comparison calculators, bonus filters):**
- Add React/Vue/Svelte components within Astro (islands architecture)
- Use client:load directive only for interactive components
- Because: Minimal JS payload, most of site remains static HTML

**If affiliate tracking is critical:**
- Use third-party affiliate platforms (LeadDyno, Everflow)
- Add UTM parameters to affiliate URLs
- Track via Google Analytics + first-party data
- Because: Static site can't do server-side click tracking. Affiliate networks handle attribution.

**If legal compliance (18+, responsible gambling, affiliate disclosure) is complex:**
- Use JSON config for disclaimer text (version-controlled, auditable)
- Generate compliance modals/banners from content
- Include schema.org structured data for affiliate disclosure
- Because: Keeps legal text centralized, easy to audit and update

**If blog/review content added later:**
- Mix Markdown + JSON in Collections
- Use separate collection types (casinos: JSON, reviews: Markdown)
- Because: Flexible, supports different content structures

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| Astro 5.17+ | Node 22 LTS | Requires Node >=18, tested with 22 LTS (current stable). npm 10 bundled. |
| @astrojs/tailwind | Tailwind 4.1+ | Official integration maintained. Uses @tailwindcss/vite plugin internally. |
| Sharp 0.34+ | Astro 5.17+ | Astro 5.0+ prefers Sharp over Squoosh for static builds. Can coexist with Squoosh. |
| zod 3.x | Astro 5.17+ | Standard for Collections schemas. No version conflicts expected. Part of Astro Collections example. |
| GitHub Actions | All tools | No version locking needed. Actions auto-update. Astro provides @withastro/action for turnkey setup. |
| Lighthouse | npm 10.x | CLI tool independent of Node version constraints. Can run via npm scripts. |
| TypeScript 5.x | Astro 5.17+ | Astro built on TypeScript. Auto-installed with @astrojs/check. Optional for projects. |

## Sources

- [Astro 5.17 Official Documentation](https://astro.build/) — Current version, Islands architecture, GitHub Pages deployment guide
- [Astro Content Collections API](https://docs.astro.build/en/guides/content-collections/) — JSON data management with Zod schemas
- [Astro Collections for Static Generation](https://dev.solita.fi/2024/12/02/building-static-websites-with-astro.html) — Production patterns for JSON-driven sites
- [Tailwind CSS 4.1 Documentation](https://tailwindcss.com/) — Latest features, v4 CSS variable theming, P3 color support
- [Top 5 Static Site Generators 2025 – CloudCannon](https://cloudcannon.com/blog/the-top-five-static-site-generators-for-2025-and-when-to-use-them/) — Comparative analysis, use cases
- [Astro vs Next.js 2025 Comparison](https://medium.com/@sanjeevanibhandari3/which-ones-really-the-fastest-web-framework-for-2025-astro-vs-next-js-90de7af71db4) — Performance metrics, 40% faster static builds with Astro
- [Hugo v0.155.2 Official Docs](https://gohugo.io/) — Alternative for massive sites, build speed comparison
- [Eleventy v3.1.2 Documentation](https://www.11ty.dev/) — Alternative for flexibility-first approach, build performance data
- [Node.js LTS Schedule 2025-2026](https://nodejs.org/en/about/releases/) — Node 22 LTS active through April 2027
- [GitHub Actions for GitHub Pages – peaceiris](https://github.com/peaceiris/actions-gh-pages) — Deployment automation standard
- [Sharp Image Processing Documentation](https://sharp.pixelplumbing.com/) — Required for Astro static builds, optimization ratios
- [Affiliate Tracking Best Practices 2025 – LeadDyno](https://www.leaddyno.com/blog/better-affiliate-tracking-and-links) — Server-side tracking for static sites, UTM parameter approach
- [Open Graph Protocol Best Practices 2025](https://ogp.me/) — Social sharing meta tags, image dimension recommendations
- [Schema.org Structured Data for SEO 2025](https://comms.thisisdefinition.com/insights/ultimate-guide-to-structured-data-for-seo) — JSON-LD markup, AI search visibility

---

**Stack Research Complete:** Astro 5.17+ with Tailwind CSS 4.1+, deployed to GitHub Pages via GitHub Actions.

**Key Decision:** Astro chosen for zero-JavaScript-by-default static architecture, fastest builds for JSON content, and seamless GitHub Pages deployment. Tailwind for utility-first styling with minimal bundle overhead. Third-party affiliate platforms for tracking (static site constraint).
