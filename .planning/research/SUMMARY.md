# Research Summary: Casino Affiliate Website

**Project:** Static Casino Affiliate Website
**Researched:** 2026-02-03
**Overall Confidence:** MEDIUM-HIGH

## Key Recommendations

### Stack
**Astro 5.17+ with Tailwind CSS 4.1+** deployed to GitHub Pages via GitHub Actions.

- Zero JavaScript by default (static HTML output)
- JSON-based content management via Astro Collections API with Zod validation
- Build time: 3-5 seconds for 100+ pages
- No backend required — full static hosting
- Image optimization via Sharp (40-70% size reduction)

### Table Stakes (Must Have for v1)
| Feature | Why Critical |
|---------|--------------|
| Casino ratings/scores | Core value proposition |
| Bonus details (amount, wagering, expiry) | Primary user intent |
| License verification display | Trust signal |
| Mobile-responsive design | 60%+ traffic is mobile |
| Affiliate link CTAs | Monetization path |
| Affiliate disclosure | FTC compliance (legal requirement) |
| 18+ warnings | Regulatory requirement |
| Responsible gambling resources | Regulatory requirement |

### Differentiators (v1.x and Beyond)
| Feature | Competitive Advantage |
|---------|----------------------|
| Hands-on bonus testing | Most sites just copy marketing copy |
| Payout speed verification | Rare — builds trust |
| Honest negative reviews | Industry avoids criticism |
| Support quality testing | Actual response times, not claimed |
| Transparent ranking criteria | Counter industry's commission-based ranking |

### Anti-Features (Avoid)
| Don't Build | Why |
|-------------|-----|
| Ranking by affiliate commission | Destroys trust when users notice |
| User-submitted reviews | Will be gamed by casinos/competitors |
| "How to win at gambling" content | Responsible gambling liability |
| Copy-pasted casino marketing | Google YMYL penalties for duplicate content |

## Architecture Overview

```
+------------------------------------------------+
|          PRESENTATION (Astro/HTML)             |
+------------------------------------------------+
|  Homepage | Casino Reviews | Bonuses | Legal   |
+------------------------------------------------+
|              DATA (JSON Collections)           |
+------------------------------------------------+
|  casinos.json | bonuses.json | config.json     |
+------------------------------------------------+
|          HOSTING (GitHub Pages)                |
+------------------------------------------------+
```

**Content Update Flow:**
1. Operator edits JSON files
2. Git commit + push
3. GitHub Actions builds Astro site
4. GitHub Pages serves static HTML

## Critical Pitfalls to Prevent

| Pitfall | Prevention | Phase |
|---------|------------|-------|
| Missing affiliate disclosure | Clear disclosure before every affiliate link | Phase 1 |
| No responsible gambling warnings | 18+ warnings, helplines, resources on all gambling pages | Phase 1 |
| Stale bonus information | "Last verified" timestamps, weekly content audits | Phase 2 |
| Google YMYL penalties | Original content only, E-E-A-T signals, no keyword stuffing | Phase 1 |
| Trust collapse from bias | Publish ranking criteria, include real pros/cons | Phase 1 |
| JSON validation errors | Zod schemas, pre-deployment validation | Phase 1 |

## Suggested Phase Structure

Based on architecture dependencies and pitfall prevention:

| Phase | Focus | Key Deliverables |
|-------|-------|------------------|
| 1 | Foundation & Compliance | Astro setup, base layout, JSON schemas, legal pages (disclosure, 18+, responsible gambling) |
| 2 | Content System | Casino data structure, bonus data, review templates, JSON Collections |
| 3 | Core Pages | Homepage, casino review pages, bonuses comparison page |
| 4 | Affiliate Integration | Link injection, UTM tracking, click analytics placeholder |
| 5 | SEO & Meta | Sitemap, robots.txt, Open Graph, JSON-LD schema markup |
| 6 | Polish & Performance | Image optimization, mobile refinement, Lighthouse audit |

**Build Order Rationale:**
- Compliance first (legal pages) — non-negotiable risk mitigation
- Data structure before views — schema decisions are expensive to change
- Core pages before SEO — need content to optimize
- Performance last — static sites are fast by default, optimize based on real metrics

## Open Questions for Phase Planning

1. **Jurisdiction scope:** Which countries/states will the site target? Compliance requirements vary significantly (UK, EU, US states have different rules)

2. **Casino selection:** Which 5-10 casinos will launch with? Research suggests quality over quantity — test them thoroughly

3. **Affiliate network:** Which affiliate program(s) to integrate? (LeadDyno, Everflow, Scaleo, or direct casino programs)

4. **Content freshness strategy:** How often will bonuses be verified? Weekly manual checks or automated monitoring?

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack (Astro + Tailwind) | HIGH | Verified against official 2026 docs |
| Table stakes features | HIGH | Consistent across 6+ casino review platforms |
| Compliance requirements | HIGH | FTC, AGA sources verified |
| Architecture patterns | MEDIUM | Standard JAMstack patterns, casino-specific flows inferred |
| Pitfall prevention | MEDIUM | General patterns verified, some casino-specific timing estimates |

## Files Created

| File | Content |
|------|---------|
| STACK.md | Technology recommendations with versions, rationale, alternatives |
| FEATURES.md | Feature landscape: table stakes, differentiators, anti-features, MVP definition |
| ARCHITECTURE.md | System structure, component boundaries, data flow, build order |
| PITFALLS.md | 7 critical pitfalls with prevention strategies, recovery approaches |
| SUMMARY.md | This file — executive synthesis |

---

**Ready for:** Requirements definition and roadmap creation
