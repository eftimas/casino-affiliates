# Roadmap: CasinoAffiliates

## Overview

This roadmap delivers a static casino affiliate website from zero to a fully functional, SEO-ready site that visitors can use to compare casino bonuses and click through affiliate links. Work proceeds foundation-first: legal compliance and content infrastructure are established before any casino-facing pages are built, ensuring data schemas are locked before views consume them. The final phase layers on SEO signals and performance tuning once all content is in place.

## Phases

**Phase Numbering:**
- Integer phases (1, 2, 3): Planned milestone work
- Decimal phases (2.1, 2.2): Urgent insertions (marked with INSERTED)

Decimal phases appear between their surrounding integers in numeric order.

- [x] **Phase 1: Foundation & Compliance** - Astro project scaffolding, base layout, legal/compliance pages, JSON content management infrastructure
- [ ] **Phase 2: Content System** - Casino and bonus data structures with Zod-validated JSON collections
- [ ] **Phase 3: Casino Reviews** - Individual casino review pages consuming content system data
- [ ] **Phase 4: Homepage & Bonuses** - Homepage with featured casinos and bonuses comparison page
- [ ] **Phase 5: SEO & Polish** - Meta tags, schema markup, sitemap, performance optimization

## Phase Details

---

### Phase 1: Foundation & Compliance

**Goal**: The project builds, deploys to GitHub Pages, and every page carries the legal and compliance signals required before any casino content goes live.

**Depends on**: Nothing (first phase)

**Requirements**: LEGAL-01, LEGAL-02, LEGAL-03, LEGAL-04, LEGAL-05, CONTENT-01, CONTENT-02, CONTENT-03, TECH-01

**Success Criteria** (what must be TRUE):
  1. The site builds with Astro and deploys to GitHub Pages via GitHub Actions with zero errors
  2. Every page that will contain affiliate links displays an affiliate disclosure banner (LEGAL-01 foundation in place)
  3. A 18+ gambling warning is visible on relevant pages and a responsible gambling resource section with helpline links appears in the site footer (LEGAL-02, LEGAL-03)
  4. Standalone Terms of Use and Privacy Policy pages exist and are linked from the site footer (LEGAL-04, LEGAL-05)
  5. A solo operator can add or update a casino or bonus by editing a JSON file, committing, and pushing -- the site rebuilds with the new data and no code changes are needed (CONTENT-01, CONTENT-02, CONTENT-03)

**Plans**: 3 plans

Plans:
- [x] 01-01-PLAN.md -- Astro project setup, GitHub Actions CI/CD, base layout with dark blue/green theme, mobile-responsive grid
- [x] 01-02-PLAN.md -- Legal and compliance pages (Terms, Privacy, disclosure banner, 18+ warning, responsible gambling footer)
- [x] 01-03-PLAN.md -- JSON content management system (casino schema, bonus schema, Zod validation, git deploy workflow)

---

### Phase 2: Content System

**Goal**: Casino and bonus data is fully defined in validated JSON collections and can be consumed by any page component -- the data layer is complete and stable before any review or comparison page is built.

**Depends on**: Phase 1

**Requirements**: CASINO-01, CASINO-02, CASINO-03, CASINO-04, BONUS-01, BONUS-02, BONUS-04

**Success Criteria** (what must be TRUE):
  1. At least 5 casinos exist in the JSON data with name, logo, star rating, license/regulatory body, and accepted payment methods all populated and rendering correctly when queried (CASINO-01 through CASINO-04)
  2. Each casino's bonus entry includes amount, type (welcome/no-deposit/free spins), wagering requirements displayed prominently, and game restriction notes (BONUS-01, BONUS-02, BONUS-04)
  3. Adding a new casino with a full bonus record to the JSON files produces no validation errors and the data is immediately available to page templates after build

**Plans**: TBD

Plans:
- [ ] 02-01: Casino data collection -- populate 5+ real casinos with ratings, licenses, payment methods in JSON
- [ ] 02-02: Bonus data collection -- populate bonus details (amounts, wagering, restrictions) for each casino
- [ ] 02-03: Astro collection integration -- wire JSON files into typed Astro collections with Zod schemas, verify all fields render

---

### Phase 3: Casino Reviews

**Goal**: A visitor can land on any individual casino's review page and find a complete, trustworthy evaluation with a clear path to claim the bonus.

**Depends on**: Phase 2

**Requirements**: REVIEW-01, REVIEW-02, REVIEW-03, REVIEW-04

**Success Criteria** (what must be TRUE):
  1. Each casino in the data set has its own dedicated review page at a stable URL (REVIEW-01)
  2. Every review page displays a structured pros and cons list specific to that casino (REVIEW-02)
  3. A prominent "Claim Bonus" affiliate CTA button is visible on every review page without scrolling past the fold (REVIEW-03)
  4. Category ratings (games, support, payments, trust) are displayed as distinct scored sections on the review page (REVIEW-04)

**Plans**: TBD

Plans:
- [ ] 03-01: Review page template -- layout with hero, rating display, category ratings, pros/cons
- [ ] 03-02: Affiliate CTA integration -- prominent Claim Bonus button with placeholder affiliate links
- [ ] 03-03: Multi-casino generation -- dynamic page generation from collection data, verify all casinos produce valid review pages

---

### Phase 4: Homepage & Bonuses

**Goal**: A visitor arriving at the site root immediately understands what the site offers and can either browse the top casinos or jump to a full bonus comparison.

**Depends on**: Phase 3

**Requirements**: HOME-01, HOME-02, HOME-03, BONUS-03

**Success Criteria** (what must be TRUE):
  1. The homepage loads with a hero section containing a compelling headline about casino bonuses and a clear statement of site purpose (HOME-01, HOME-03)
  2. The homepage displays a featured comparison of the top 3-5 casinos with key differentiators visible at a glance (HOME-02)
  3. A standalone Bonuses page exists with a comparison table that users can sort and filter by bonus type, amount, or casino (BONUS-03)
  4. Navigation between homepage, individual casino reviews, and the bonuses page works without dead links

**Plans**: TBD

Plans:
- [ ] 04-01: Homepage -- hero section, site introduction, featured casino comparison block
- [ ] 04-02: Bonuses comparison page -- sortable/filterable table pulling from bonus data
- [ ] 04-03: Site navigation and cross-linking -- verify all pages link correctly, no dead ends

---

### Phase 5: SEO & Polish

**Goal**: The site is discoverable by search engines, loads fast enough to satisfy Google Core Web Vitals, and presents professional metadata on every page.

**Depends on**: Phase 4

**Requirements**: TECH-02, TECH-03, TECH-04

**Success Criteria** (what must be TRUE):
  1. Every page has a unique, descriptive meta title and meta description; sitemap.xml is generated and robots.txt is in place (TECH-02)
  2. Casino review pages include valid JSON-LD schema markup for reviews that validates against Google's Rich Results Test (TECH-03)
  3. All pages score under 3 seconds on a simulated mobile connection in a Lighthouse performance audit, with images optimized (TECH-04)

**Plans**: TBD

Plans:
- [ ] 05-01: SEO fundamentals -- per-page meta tags, heading hierarchy audit, sitemap.xml generation, robots.txt
- [ ] 05-02: Schema markup -- JSON-LD review schema on casino pages, validate with Google Rich Results Test
- [ ] 05-03: Performance audit -- Lighthouse run, image optimization via Astro/Sharp, fix any sub-3-second failures

---

## Progress

**Execution Order:**
Phases execute in numeric order: 1 -> 2 -> 3 -> 4 -> 5

| Phase | Plans Complete | Status | Completed |
|-------|----------------|--------|-----------|
| 1. Foundation & Compliance | 3/3 | Complete | 2026-02-04 |
| 2. Content System | 0/3 | Not started | - |
| 3. Casino Reviews | 0/3 | Not started | - |
| 4. Homepage & Bonuses | 0/3 | Not started | - |
| 5. SEO & Polish | 0/3 | Not started | - |
